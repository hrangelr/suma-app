from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Permite que el frontend (en otro dominio) llame a esta API


@app.route("/")
def home():
    return jsonify({"mensaje": "API de suma funcionando correctamente 🎉"})


@app.route("/api/sumar", methods=["POST"])
def sumar():
    datos = request.get_json(silent=True) or {}

    try:
        numero1 = float(datos.get("numero1"))
        numero2 = float(datos.get("numero2"))
    except (TypeError, ValueError):
        return jsonify({"error": "Envía 'numero1' y 'numero2' como números válidos"}), 400

    resultado = numero1 + numero2

    return jsonify({
        "numero1": numero1,
        "numero2": numero2,
        "resultado": resultado
    })


if __name__ == "__main__":
    # Render usa la variable de entorno PORT
    import os
    puerto = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=puerto, debug=True)
