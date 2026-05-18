import pandas as pd
from db import get_connection

def fetch_data():
    conn = get_connection()
    query = "SELECT * FROM sales_data"
    df = pd.read_sql(query, conn)
    return df

def process_data(df):
    summary = df.groupby('category')['amount'].sum().reset_index()
    return summary