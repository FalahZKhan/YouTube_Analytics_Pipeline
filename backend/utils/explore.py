import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns
from wordcloud import WordCloud, STOPWORDS
import numpy as np
import os

def preprocess_data(csv_path):
  df=pd.read_csv(csv_path)
    
    #create a new column for length of video title
  df['title_length'] = df['title'].astype(str).apply(len)
    
    #Log transform of 'views' to reduce skewness and normalize
  df['log_views']=np.log1p(df['views'])
    
    #categorize video durations into bins\
  df['duration_bins'] = pd.cut(df['duration_sec'], bins =[0,120,600,1800,np.inf], labels = ['Short','Medium','Long','Very Long'] )

    #create popularity quartiles ( Low to Very High ) based on views
  df['popularity'] = pd.qcut(df['views'],q=4,labels = ['low','mid','high','very high'] )
  return df #return the processed DataFrame

    #Function to generate all required graphs and return insights
def generate_graphs(df, graph_dir='graphs'):
    os.makedirs(graph_dir, exist_ok=True)  # Create graphs folder if it doesn't exist

    insights = []  # Store insights to return later

    # --- Graph 1: Boxplot of Duration vs Log(Views) ---
    plt.figure(figsize=(8, 5))
    sns.boxplot(x='duration_bins', y='log_views', data=df)
    plt.title('Duration Category vs Log(Views)')
    plt.tight_layout()
    plt.savefig(f'{graph_dir}/duration_vs_views.png')
    plt.close()

    # --- Graph 2: Scatter Plot of Tags Count vs Log(Views) ---
    plt.figure(figsize=(8, 5))
    sns.scatterplot(x='tags_count', y='log_views', data=df, alpha=0.6)
    plt.title('Tags Count vs Log(Views)')
    plt.tight_layout()
    plt.savefig(f'{graph_dir}/tags_vs_views.png')
    plt.close()

    # Insight: Which video duration category has the highest average views?
    avg_views_by_duration = df.groupby('duration_bins', observed = True)['views'].mean()
    top_duration = avg_views_by_duration.idxmax()
    insights.append(f"On average, '{top_duration}' videos get the highest views.")

    # --- Graph 3: Bar Plot of Average Views by Duration Category ---
    plt.figure(figsize=(8, 5))
    sns.barplot(x='duration_bins', y='views', data=df, estimator=np.mean, ci=None)
    plt.title('Average Views by Video Duration')
    plt.tight_layout()
    plt.savefig(f'{graph_dir}/avg_views_by_duration.png')
    plt.close()

    # Add average view insights for each duration bin
    for cat, val in avg_views_by_duration.items():
        insights.append(f"Avg views for '{cat}' videos: {int(val):,}")

    # --- Graph 4: WordCloud from All Video Titles ---
    all_titles = ' '.join(df['title'].dropna().astype(str).tolist())
    wordcloud = WordCloud(
        width=1000,
        height=500,
        background_color='white',
        stopwords=STOPWORDS
    ).generate(all_titles)

    plt.figure(figsize=(12, 6))
    plt.imshow(wordcloud, interpolation='bilinear')
    plt.axis('off')
    plt.title('Most Frequent Words in Video Titles')
    plt.tight_layout()
    plt.savefig(f'{graph_dir}/title_wordcloud.png')
    plt.close()
    insights.append("WordCloud generated showing most frequent words in titles.")

    # --- Graph 5: Correlation Heatmap ---
    numeric_cols = df.select_dtypes(include=['int64', 'float64']).drop(columns=['log_views'], errors='ignore')
    corr = numeric_cols.corr()

    plt.figure(figsize=(8, 6))
    sns.heatmap(corr, annot=True, cmap='coolwarm', fmt='.2f')
    plt.title('Feature Correlation Matrix')
    plt.tight_layout()
    plt.savefig(f'{graph_dir}/correlation_heatmap.png')
    plt.close()

    # Insight: Most correlated feature with 'views'
    top_corr_feature = corr['views'].drop('views').abs().idxmax()
    top_corr_value = corr['views'][top_corr_feature]

    # Describe strength of correlation
    if abs(top_corr_value) >= 0.8:
        strength = "very strong"
    elif abs(top_corr_value) >= 0.5:
        strength = "moderate"
    elif abs(top_corr_value) >= 0.3:
        strength = "weak"
    else:
        strength = "very weak"

    direction = "positive" if top_corr_value > 0 else "negative"
    insights.append(f"The most correlated feature with views is '{top_corr_feature}' ({top_corr_value:.2f}): {strength} {direction} relationship.")

    # --- Graph 6: Top 5 Most Correlated Features with Views ---
    top_corrs = corr['views'].drop('views').sort_values(key=abs, ascending=False).head(5)

    plt.figure(figsize=(8, 5))
    sns.barplot(x=top_corrs.values, y=top_corrs.index, palette='viridis')
    plt.title('Top 5 Features Most Correlated with Views')
    plt.xlabel('Correlation with Views')
    plt.tight_layout()
    plt.savefig(f'{graph_dir}/top5_corr_with_views.png')
    plt.close()

    # Add insight for each of top 5 features
    for feature, val in top_corrs.items():
        if abs(val) >= 0.8:
            strength = "very strong"
        elif abs(val) >= 0.5:
            strength = "moderate"
        elif abs(val) >= 0.3:
            strength = "weak"
        else:
            strength = "very weak"
        direction = "positive" if val > 0 else "negative"
        insights.append(
            f"'{feature}' has a {strength} {direction} correlation of {val:.2f} with views."
        )

    return insights  # Return all insights to display in backend/frontend