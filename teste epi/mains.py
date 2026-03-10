from flask import Flask, request, jsonify

app = Flask (__name__)

dados = [
    {'Titulo': 'EUA ataca Irã', 
     "descricao":''},
    {'Titulo':'Brasileiros começam a fazer o L',
    'descriçao':'descriçao da noticia' }
]
@app.route('/noticia')
def noticias():
    return jsonify(dados)