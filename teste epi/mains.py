import flask import flask,requests, jsonify
app = flask(__name__)

dados = ['Exemplo 1','Exemplo 2',  'Exemplo 3']
@app.route('/noticia')
def noticia():
    jsonify()