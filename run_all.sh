
#!/usr/bin/env bash
set -e
echo "Activate your virtualenv first, then run this script."
echo "Installing Python deps..."
pip install -r requirements.txt
echo "Running quick ML training..."
python -m ml.ml_service
echo "Running pytest..."
pytest -q tests
