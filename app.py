from flask import Flask, render_template, request
import google.generativeai as genai

# Replace with your actual API key
genai.configure(api_key="AIzaSyDrvfxH_UzkAvdPs4TpKAq2MannpOBWJzo")

# Choose a Gemini model
model = genai.GenerativeModel("gemini-3.1-flash-lite-preview")

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def home():
    response_text = ""
    if request.method == "POST":
        # Safely get the input from form
        user_input = request.form.get("prompt", "")
        if user_input:
            try:
                response = model.generate_content(user_input)
                response_text = response.text
            except Exception as e:
                response_text = f"Error: {str(e)}"
    return render_template("index.html", response=response_text)

if __name__ == "__main__":
    app.run(debug=True)