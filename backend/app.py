from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

csv_path = os.path.join(os.path.dirname(__file__), 'datas', 'pokemon.csv')
try:
    pkmnData = pd.read_csv(csv_path)
    # replace NaN with None so jsonify won't fail
    pkmnData = pkmnData.where(pd.notnull(pkmnData), None)
    # convert DataFrame to list of dicts (records)
    pkmn_list = pkmnData.to_dict(orient='records')
except FileNotFoundError:
    pkmn_list = []
except Exception as e:
    # In case of other read issues, signal via an empty list and print the error
    print('Error reading CSV:', e)
    pkmn_list = []


@app.route("/")
def index():
    data = "ciao mondo"
    return data

@app.route("/profilo")
def profilo():
    profiloData = {
        "nome": "abdul",
        "cognome": "ibrahim",
        "eta": "18"
    }

    return jsonify(profiloData)


@app.route('/pokemon')
def pokemons():
    # Return the pre-loaded list of pokemons converted from CSV
    return jsonify(pkmn_list)

if __name__ == "__main__":
    app.run(debug=True, port=5000)

