import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from wordcloud import WordCloud, STOPWORDS
import numpy as np
import os

print("Script is running...")

# Load data
df = pd.read_csv('data/14_youtube_video_popularity.csv')

# Feature Engineering
df['title_length'] = df['title'].astype(str).apply(len)
df['log_views'] = np.log1p(df['views'])  # log scale
df['duration_bins'] = pd.cut(df['duration_sec'],
                             bins=[0, 120, 600, 1800, np.inf],
                             labels=['Short', 'Medium', 'Long', 'Very Long'])

# Create 'graphs' folder if not exists
os.makedirs('graphs', exist_ok=True)

# Plot 1: Duration vs Views
plt.figure(figsize=(8, 5))
sns.boxplot(x='duration_bins', y='log_views', data=df)
plt.title('Duration Category vs Log(Views)')
plt.xlabel('Duration Category')
plt.ylabel('Log(Views)')
plt.tight_layout()
plt.savefig('graphs/duration_vs_views.png')
plt.close()

# Insight 1: Which Duration category gets most views?
avg_views_by_duration = df.groupby('duration_bins')['views'].mean()
top_duration = avg_views_by_duration.idxmax()
print(f"Insight: On average, '{top_duration}' videos get the highest views.")

# Plot 2: Tags Count vs Views
plt.figure(figsize=(8, 5))
sns.scatterplot(x='tags_count', y='log_views', data=df, alpha=0.6)
plt.title('Tags Count vs Log(Views)')
plt.xlabel('Tags Count')
plt.ylabel('Log(Views)')
plt.tight_layout()
plt.savefig('graphs/tags_vs_views.png')
plt.close()

# Insight 2: Correlation between tags and views 
tags_corr = df[['tags_count', 'views']].corr().iloc[0, 1]
print(f"Insight: Correlation between number of tags and views is {tags_corr:.2f}.")

# Plot 3: Average Views by Video Duration Category
plt.figure(figsize=(8, 5))
sns.barplot(x='duration_bins', y='views', data=df, estimator=np.mean, ci=None)
plt.title('Average Views by Video Duration Category')
plt.xlabel('Video Duration')
plt.ylabel('Average Views')
plt.tight_layout()
plt.savefig('graphs/avg_views_by_duration.png')
plt.close()
print("Graph: avg_views_by_duration.png saved.")

# Insight 3: Exact average views per duration bin
for cat, val in avg_views_by_duration.items():
    print(f"Insight: Avg views for '{cat}' videos: {int(val):,}")

# Plot 4: WordCloud from Titles
all_titles = ' '.join(df['title'].dropna().astype(str).tolist())
wordcloud = WordCloud(width=1000, height=500,
                      background_color='white',
                      stopwords=STOPWORDS).generate(all_titles)

plt.figure(figsize=(12, 6))
plt.imshow(wordcloud, interpolation='bilinear')
plt.axis('off')
plt.title('Most Frequent Words in Video Titles')
plt.tight_layout()
plt.savefig('graphs/title_wordcloud.png')
plt.close()
print("Graph: title_wordcloud.png saved.")
print("Insight: WordCloud generated from all video titles shows the most used keywords.")

# Plot 5: Correlation Heatmap
# Remove log_views from correlation
numeric_cols = df.select_dtypes(include=['int64', 'float64']).drop(columns=['log_views'], errors='ignore')
corr = numeric_cols.corr()

plt.figure(figsize=(8, 6))
sns.heatmap(corr, annot=True, cmap='coolwarm', fmt='.2f')
plt.title('Feature Correlation Matrix')
plt.tight_layout()
plt.savefig('graphs/correlation_heatmap.png')
plt.close()
print('Graph: correlation_heatmap.png saved.')

# Insight 5: Feature most correlated with views (excluding log_views)
top_corr_feature = corr['views'].drop('views').abs().idxmax()
top_corr_value = corr['views'][top_corr_feature]

print(f"Insight: The feature most strongly correlated with views is '{top_corr_feature}' with a correlation of {top_corr_value:.2f}.")

# Add plain language interpretation
if abs(top_corr_value) >= 0.8:
    strength = "very strong"
elif abs(top_corr_value) >= 0.5:
    strength = "moderate"
elif abs(top_corr_value) >= 0.3:
    strength = "weak"
else:
    strength = "very weak"

direction = "positive" if top_corr_value > 0 else "negative"

print(f"Interpretation: There is a {strength} {direction} relationship between '{top_corr_feature}' and views. As '{top_corr_feature}' increases, views tend to {'increase' if top_corr_value > 0 else 'decrease'}.")

# Create Popularity Quartiles
df['popularity'] = pd.qcut(df['views'], q=4, labels=['Low', 'Mid', 'High', 'Very High'])

# Plot 6: Top 5 features most correlated with views
top_corrs = corr['views'].drop('views').sort_values(key=abs, ascending=False).head(5)

plt.figure(figsize=(8, 5))
sns.barplot(x=top_corrs.values, y=top_corrs.index, palette='viridis')
plt.title('Top 5 Features Most Correlated with Views')
plt.xlabel('Correlation with Views')
plt.ylabel('Features')
plt.xlim(-1, 1)
plt.tight_layout()
plt.savefig('graphs/top5_corr_with_views.png')
plt.close()
print("Graph: top5_corr_with_views.png saved.")

print("\nTop 5 Features Correlated with Views:")
for feature, corr_val in top_corrs.items():
    if abs(corr_val) >= 0.8:
        strength = "very strong"
    elif abs(corr_val) >= 0.5:
        strength = "moderate"
    elif abs(corr_val) >= 0.3:
        strength = "weak"
    else:
        strength = "very weak"

    direction = "positive" if corr_val > 0 else "negative"
    print(f"- '{feature}' has a {strength} {direction} correlation of {corr_val:.2f} with views. "
          f"As '{feature}' increases, views tend to {'increase' if corr_val > 0 else 'decrease'}.")

print("Graphs and insights generated successfully!")
input("Press Enter to exit...")
