# Toolroom - Gemini Tool-Calling Agent

A Gemini-powered tool-calling agent with both a Python CLI runner and an interactive web playground.

## Features

- 🤖 **Gemini Agent**: Built using Google GenAI SDK (`google-genai`).
- 🔧 **Function Calling / Tools**:
  - `add_numbers`: Perform basic arithmetic additions.
  - `product_info`: Product lookup catalog with pricing and category details.
- 💻 **Interactive Web Playground**: Clean, modern dark-mode UI for testing agent tool execution.
- ⚡ **CLI Agent**: Terminal-based chat interface (`tyio.py`).

## Getting Started

### 1. Prerequisites

- Python 3.10+
- Google Gemini API Key ([Get an API key from Google AI Studio](https://aistudio.google.com/))

### 2. Installation

1. Clone the repository:
   ```bash
   git clone <YOUR_REPOSITORY_URL>
   cd ytpo
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   # On Windows:
   .\.venv\Scripts\Activate.ps1
   # On macOS/Linux:
   source .venv/bin/activate
   ```

3. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### 3. Environment Configuration

Copy the sample environment file and add your Gemini API key:
```bash
cp .env.example .env
```
Open `.env` and set:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Running the Project

#### CLI Agent:
```bash
python tyio.py
```

#### Web Interface:
Open `index.html` in your browser or run a simple local HTTP server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Project Structure

```
├── .env.example      # Example environment configuration
├── .gitignore         # Git ignore rules (secrets, venv, cache)
├── index.html         # Web playground frontend
├── requirements.txt   # Python dependencies
├── script.js          # Web playground logic
├── styles.css         # Styling for web interface
├── tyio.py            # Python Gemini agent with tool calling
└── README.md          # Project documentation
```

## License

MIT
