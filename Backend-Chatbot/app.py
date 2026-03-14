from flask import Flask, render_template, request
import google.generativeai as genai
import ee
import os

ee.Authenticate()
ee.Initialize(project='august-theme-468207-e1')

# Gemini API
genai.configure(api_key="AIzaSyB2qfV1fxq1ByNwjybb9Gi1v-nrqabe9oI")

model = genai.GenerativeModel("gemini-3.1-flash-lite-preview")

# Setup Flask with correct template and static folders
app = Flask(__name__, 
            template_folder=os.path.join(os.path.dirname(__file__), 'templates'),
            static_folder=os.path.join(os.path.dirname(__file__), 'static'))

def get_water_data():
    
    dataset = ee.Image("JRC/GSW1_4/GlobalSurfaceWater")
    
    water = dataset.select("occurrence")

    stats = water.reduceRegion(
        reducer=ee.Reducer.mean(),
        geometry=ee.Geometry.Rectangle([68, 23, 80, 30]),
        scale=1000
    )

    return stats.getInfo()


@app.route("/", methods=["GET","POST"])
def home():

    response_text = ""

    if request.method == "POST":

        prompt = request.form.get("prompt", "")

        if prompt:
            gee_data = get_water_data()

            full_prompt = f"""
            User Question: {prompt}

            Google Earth Engine Data:
            {gee_data}

            Answer the question using this data.
            """

            response = model.generate_content(full_prompt)

            response_text = response.text

    return render_template("bot.html", response=response_text)


app.run(debug=True)
