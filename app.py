from flask import Flask, flash, redirect, request
from flask import render_template, render_template_string
from flask_ckeditor import CKEditor
import os #manages and interacts with all files/directories
import shutil #removes files/directories
import subprocess #obtains list of files available in the directory

app = Flask(__name__)
app.secret_key = b'_5#y2L"F4Q8z\n\xec]/'
ckeditor = CKEditor(app)
FIRST_WORKING_DIRECTORY = os.getcwd()

def has_file_extensions(filename):
    root, extension = os.path.splitext(filename)
    return bool(extension) and bool(root)

@app.route('/')
def root():
    current_working_directory = os.getcwd()
    # files = subprocess.run(['ls', current_working_directory], capture_output=True, text=True).stdout
    print(os.listdir())
    files = []
    directories=[]
    for item in os.listdir():
        if item[0] == ".":
            continue
        elif has_file_extensions(item):
            files.append(item)
        else:
            directories.append(item)
    print(files)
    print(directories)
    return render_template(
                "modal.html",
                current_working_directory = current_working_directory,
                current_directories= directories,
                current_files = files,
            )

@app.route('/cd')
def cd():
    os.chdir(request.args.get('path'))
    return redirect('/')

@app.route("/md")
def md():
    try:
        os.mkdir(request.args.get('folder'))
    except:
        error = [409, "Directory Already Exists"]
        return render_template('error.html', error=error)
    return redirect('/')

@app.route("/mf")
def mf():
    try:
        open(request.args.get('file'),"x")
    except:
        error=[409, "File Already Exists"]
        return render_template('error.html', error=error)
    return redirect('/')

@app.route("/rm")
def rm():
    shutil.rmtree(os.getcwd+ "/"+ request.args.get("dir"))
    return redirect('/')

@app.route("/rmfile")
def rmfile():
    try:
        os.remove(request.args.get("dir"))
    except:
        error=[404, "File does not exist"]
        return render_template('error.html', error=error)
    return redirect("/")

@app.route("/view")
def view():
    with open(request.args.get('file')) as f:
        data = f.read().replace('\n', '<br>')
    return render_template("editor.html",article_body = data, file_name=request.args.get('file'))

@app.route('/save', methods=['POST'])
def new_post():
    content = request.form.get('ckeditor')
    fname = request.form.get('fname')
    with open(fname,"w") as f:
        f.write(content)
    return redirect('/')

if __name__ == "__main__":
    app.run(debug=True, threaded=True,port=3000)