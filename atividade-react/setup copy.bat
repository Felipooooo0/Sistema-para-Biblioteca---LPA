@echo off
echo Configurando ambiente da API...
cd Projeto-Pedro
C:\Users\aluno\AppData\Local\Python\pythoncore-3.14-64\python.exe -m venv .venv
call .venv\Scripts\activate.bat
pip install fastapi uvicorn mysql-connector-python python-dotenv email-validator
call deactivate
cd ..

echo Configurando o React...
cd biblioteca-react\frontend
call npm install
call npm install react-router-dom lucide-react tailwindcss @tailwindcss/vite tw-animate-css

echo Instalacao concluida!
pause
