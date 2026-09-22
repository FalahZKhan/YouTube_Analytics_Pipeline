from flask import Flask, jsonify, send_file, request
from utils.explore import preprocess_data, generate_graphs
import os
from flask_cors import CORS
import pandas as pd
import numpy as np
from collections import defaultdict
import pickle
from utils.feature_extractor import extract_youtube_features, extract_all_features
from utils.analyzer import get_ai_analysis

app = Flask(__name__)
CORS(app)
DATA_PATH = 'data/14_youtube_video_popularity.csv'
GRAPH_DIR = 'graphs/'

model = pickle.load(open('models/youtube_predictor.pkl', 'rb'))


# Load & process
df = preprocess_data(DATA_PATH)
insights = generate_graphs(df, GRAPH_DIR)

@app.route('/')
def home():
    return "YT Insights Backend is running!"

@app.route('/api/insights')
def get_insights():
    return jsonify(insights)

@app.route('/api/graph/<filename>')
def serve_graph(filename):
    filepath = os.path.join(GRAPH_DIR, filename)
    if os.path.exists(filepath):
        return send_file(filepath, mimetype='image/png')
    return jsonify({'error': 'Graph not found'}), 404

@app.route('/api/chart/avg-views-duration')
def chart_avg_views_duration():
    valid_bins = ['Short', 'Medium', 'Long', 'Very Long']
    selected = request.args.get("duration", "All")

    # Always calculate full summary & stats using original df (not filtered)
    full_avg_views = df.groupby('duration_bins')['views'].mean()
    full_counts = df['duration_bins'].value_counts()
    total_views_series = df.groupby('duration_bins')['views'].sum()

    avg_views = {}
    counts = {}
    for bin in valid_bins:
        val = full_avg_views.get(bin, 0)
        avg_views[bin] = 0.0 if pd.isna(val) else float(val)
        counts[bin] = int(full_counts.get(bin, 0))

    # Prepare chart data (this is filtered!)
    if selected != "All" and selected in valid_bins:
        chart_df = df[df['duration_bins'] == selected]
        avg_views_for_chart = {bin: 0.0 for bin in valid_bins}
        avg = chart_df['views'].mean()
        avg_views_for_chart[selected] = 0.0 if pd.isna(avg) else float(avg)
    else:
        avg_views_for_chart = avg_views.copy()

    detail_lines = [f"{k}: {int(v):,} avg views" for k, v in sorted(avg_views.items(), key=lambda x: x[1], reverse=True)]

    if selected == 'All':
        max_bin = max(avg_views, key=avg_views.get)
        min_bin = min(avg_views, key=avg_views.get)
        max_val = int(avg_views[max_bin])
        min_val = int(avg_views[min_bin])

        if max_val == min_val:
            insight = f"All video durations have nearly the same average views (~{max_val:,})."
        else:
            insight = (
                f"Videos in the '{max_bin}' category receive the highest average views ({max_val:,}), "
                f"while '{min_bin}' videos perform the worst with just around {min_val:,} views."
            )
    else:
        selected_avg = int(avg_views.get(selected, 0))
        selected_count = counts.get(selected, 0)
        insight = (
            f"{selected_count} video(s) in the '{selected}' category have an average of {selected_avg:,} views."
        )

    summary_table = []
    for bin in valid_bins:
        summary_table.append({
            "duration": bin,
            "avg_views": int(avg_views.get(bin, 0)),
            "total_views": int(total_views_series.get(bin, 0)),
            "video_count": counts.get(bin, 0)
        })

    low_count_bins = [b for b, c in counts.items() if c < 50]
    caution = f"Note: The following categories have fewer than 50 videos and their averages may not reflect typical performance: {', '.join(low_count_bins)}." if low_count_bins else ""

    further_insight = ""
    if counts["Short"] < 50:
        further_insight += (
            f"\nThe 'Short' category has only {counts['Short']} videos "
            f"with an average of {int(avg_views['Short']):,} views.\n"
        )
    if counts["Very Long"] > 500 and avg_views["Very Long"] > avg_views["Medium"]:
        further_insight += (
            f"\n'Very Long' videos show strong engagement ({int(avg_views['Very Long']):,} avg views "
            f"across {counts['Very Long']} videos).\n"
        )
    if counts["Medium"] > 100 and avg_views["Medium"] > avg_views["Short"]:
        further_insight += (
            f"\n'Medium' videos outperform 'Short' ones consistently.\n"
        )

    return jsonify({
        'labels': list(avg_views_for_chart.keys()),
        'data': list(avg_views_for_chart.values()),
        'insight': insight,
        'caution': caution,
        'details': detail_lines,
        'summary': summary_table,
        'extra_insights': further_insight
    })

@app.route('/api/boxplot-data')
def boxplot_data():
    box_data = defaultdict(list)
    hover_info = {}

    for bin in df['duration_bins'].dropna().unique():
        bin_df = df[df['duration_bins'] == bin]['views']
        views = bin_df.tolist()

        median = int(np.median(views))
        iqr = int(np.percentile(views, 75) - np.percentile(views, 25))
        outliers = [v for v in views if v > np.percentile(views, 75) + 1.5 * iqr]

        box_data[bin] = views
        hover_info[bin] = {
            "median": median,
            "iqr": iqr,
            "count": len(views),
            "outliers": len(outliers)
        }

    return jsonify({
        "data": box_data,
        "hover": hover_info
    })


@app.route('/api/boxplot-insights')
def boxplot_insights():
    insights = dynamic_boxplot_insights(df)
    return jsonify(insights)


def dynamic_boxplot_insights(df):
    insights = []
    medians = df.groupby('duration_bins')['views'].median()
    iqr = df.groupby('duration_bins')['views'].quantile(0.75) - df.groupby('duration_bins')['views'].quantile(0.25)
    outlier_counts = df.groupby('duration_bins')['views'].apply(
        lambda x: (x > (x.quantile(0.75) + 1.5 * (x.quantile(0.75) - x.quantile(0.25)))).sum()
    )

    top_median = medians.idxmax()
    insights.append(f"The '{top_median}' category has the highest median views ({int(medians[top_median]):,}).")

    for bin in medians.index:
        bin_median = int(medians[bin])
        bin_iqr = int(iqr[bin])
        bin_outliers = int(outlier_counts[bin])

        if bin_outliers >= 2:
            insights.append(f"'{bin}' videos show viral potential ({bin_outliers} outliers).")
        if bin_iqr < 2000:
            insights.append(f"'{bin}' videos are consistent (IQR ≈ {bin_iqr}).")
        elif 2000 <= bin_iqr <= 5000:
            insights.append(f"'{bin}' videos show moderate variability (IQR ≈ {bin_iqr}).")
        else:
            insights.append(f"'{bin}' videos are highly inconsistent (IQR ≈ {bin_iqr}).")
        if 3000 <= bin_median <= 5000:
            insights.append(f"'{bin}' videos have safe median performance (~{bin_median:,}).")
        if bin_outliers == 0:
            insights.append(f"'{bin}' has no breakout videos (no outliers).")

    return insights

@app.route('/api/tag-view-correlation')
def tag_view_correlation():
    # Filter rows with valid tag counts and views
    filtered_df = df[['tags_count', 'views']].dropna()

    # Group by tags_count and calculate average views
    group = filtered_df.groupby('tags_count')['views'].agg(['mean', 'count', 'sum']).reset_index()
    group = group.rename(columns={
        'mean': 'avg_views',
        'count': 'video_count',
        'sum': 'total_views'
    })

    # Basic insight
    top = group.sort_values('avg_views', ascending=False).iloc[0]
    insight = f"Videos with {int(top['tags_count'])} tags have the highest average views (~{int(top['avg_views']):,}). As tags increases, the number of views increases which shows how tags play an important role in determining the number of views."
    
    return jsonify({
        'labels': group['tags_count'].tolist(),
        'data': group['avg_views'].round(2).tolist(),
        'video_count': group['video_count'].tolist(),
        'total_views': group['total_views'].tolist(),
        'insight': insight
    })

@app.route('/api/youtube-predictor', methods=['POST'])
def youtube_predictor():
    data = request.json
    url = data.get('youtube_url')

    features = extract_youtube_features(url)

    if not features:
        return jsonify({"error": "Invalid YouTube URL or video not found."}), 400

    X = pd.DataFrame({
        'tags_count': [features['tags_count']],
        'duration_sec': [features['duration_sec']]
    })
    prediction = model.predict(X)[0]

    return jsonify({ 'success': True,
            'title': features['title'],
            'duration_sec': features['duration_sec'],
            'tags_count': features['tags_count'],
            'predicted_views': int(prediction),
            'model_accuracy': 0.7655})

@app.route('/api/compare', methods=['POST'])
def videos_compare():
    try:
        data = request.json 
        urls = data.get('urls', [])
        results = []
        
        if not isinstance(urls, list):
            return jsonify({'error': 'urls must be an array'}), 400
        
        if not urls:
            return jsonify({'error': 'urls array cannot be empty'}), 400

        # Check for duplicate URLs
        unique_urls = set()
        for url in urls:
            if not isinstance(url, str) or not url.strip():
                return jsonify({'error': 'Each URL must be a non-empty string'}), 400
            
            normalized_url = url.strip().lower()
            if normalized_url in unique_urls:
                return jsonify({'error': 'Duplicate URLs detected. Please provide different videos to compare.'}), 400
            
            unique_urls.add(normalized_url)

        for url in urls: 
            features = extract_all_features(url)
            if not features:
                return jsonify({'error': f'Invalid YouTube URL or video not found: {url}'}), 400

            # Convert seconds to MM:SS format
            duration_seconds = features['duration_sec']
            minutes = duration_seconds // 60
            seconds = duration_seconds % 60
            duration_formatted = f"{minutes}:{seconds:02d}"

            # Calculate CTR (example: likes/views * 100)
            ctr = (features['likes'] / features['views'] * 100) if features['views'] > 0 else 0

            results.append({
                'url': url,
                'title': features['title'],
                'duration': duration_formatted,
                'tags_count': features['tags_count'],
                'views': features['views'],
                'likes': features['likes'],
                'comments': features['comments'],
                'engagement': features['engagement_rate'],  # Renamed for frontend
                'ctr': ctr,  # Click-through rate
                'subscribers': features.get('subscription_count', 0),  # Renamed for frontend
                'category': features.get('category', 'Unknown'),  # Add if available
                'channel': features.get('channel_title', 'Unknown'),  # Renamed for frontend
                'uploadDate': features.get('published_at', 'N/A'),  # Renamed for frontend
                'avgViewDuration': features.get('avg_view_duration', '0:00'),  # Add if available
            })

        analysis = get_ai_analysis(results)

        return jsonify({
            'success': True,
            'results': results,
            'ai_analysis': analysis
        })
    except Exception as e:
        print(f"Error in /api/compare: {str(e)}")
        return jsonify({'error': f'Server error: {str(e)}'}), 500
         
if __name__ == '__main__':
    app.run(debug=True)
