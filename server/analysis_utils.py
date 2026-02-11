import pandas as pd
import numpy as np


def watchedAnalysis(df,df2):
    stats={}
    stats['total_movies'] = len(df)
    stats['oldest movie'] = {}
    stats['oldest movie']['name'] = df.iloc[df['Year'].argmin()]['Name']
    stats['oldest movie']['year'] = int(df.iloc[df['Year'].argmin()]['Year'])
    stats['newest movie']={}
    stats['newest movie']['name'] = df.iloc[df['Year'].argmax()]['Name']
    stats['newest movie']['year'] = int(df.iloc[df['Year'].argmax()]['Year'])
    
  
    stats['lowest rated all time'] = df2.sort_values(by=['Rating']).head(5)['Name'].tolist()
    
    last_year = 2025
    
    stats['highest rated last year'] = (
    df2[df2['Year'] == last_year]
    .sort_values(by='Rating', ascending=False)  # highest first
    .head(5)['Name']
    .tolist()
    )

 
    stats['average rating']=float(np.round(df2['Rating'].mean(),2))

    return stats

