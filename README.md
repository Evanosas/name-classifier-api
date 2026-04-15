# Name Classifier API

## Live URL
https://name-classifier-api.vercel.app

## Endpoint
GET /api/classify?name={name}

## Example Request
```bash
curl https://name-classifier-api.vercel.app/api/classify?name=john


Example response(200 OK)
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-15T12:00:00Z"
  }
Error Responses
400 Bad request-missing name
{
  "status": "error",
  "message": "Missing or empty name parameter"
}
404 not found - no prediction
{
  "status": "error",
  "message": "No prediction available for the provided name"
}

502 Bad Gateway- upstraem failure
{
  "status": "error",
  "message": "Upstream service error"
}
local development
# Install dependencies
npm install

# Run locally
node index.js

# Test locally
curl http://localhost:3000/api/classify?name=john





