from flask import Flask, jsonify, request
from flask_cors import CORS
from data_pipeline import fetch_data, process_data

# Create Flask app
app = Flask(__name__)
CORS(app)

# Test route (for debugging server)
@app.route('/')
def home():
    return "Server is running"

# Main API route
@app.route('/data', methods=['GET'])
def get_data():
    try:
        # Fetch data from database
        df = fetch_data()

        # Get filter from URL (optional)
        category = request.args.get('category')

        # Apply filter if provided
        if category:
            df = df[df['category'] == category]

        # Process data
        processed = process_data(df)

        # Convert to JSON and return
        return jsonify(processed.to_dict(orient='records'))

    except Exception as e:
        print("ERROR:", e)  # Debug print in terminal
        return jsonify({"error": str(e)})

# Run server
if __name__ == '__main__':
    print("🚀 Starting Flask server...")
    app.run(debug=True)