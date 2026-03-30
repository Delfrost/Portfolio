# Portfolio Website

This is a portfolio website built with Python and Streamlit.

## Setup and Run

It is highly recommended to use a virtual environment to manage project dependencies.

1.  **Create a virtual environment:**
    Open a terminal in the project folder and run:
    ```bash
    python -m venv .venv
    ```

2.  **Activate the virtual environment:**
    - On Windows (in Command Prompt or PowerShell):
      ```bash
      .venv\Scripts\activate
      ```
    - On Windows (in Git Bash / MINGW64):
      ```bash
      source .venv/Scripts/activate
      ```
    - On macOS and Linux (in bash/zsh):
      ```bash
      source .venv/bin/activate
      ```
    *You will know it's active when you see `(.venv)` at the beginning of your terminal prompt.*

3.  **Install dependencies:**
    With the virtual environment active, install the required packages:
    ```bash
    pip install -r requirements.txt
    ```

4.  **Run the application:**
    To start the web application, run the following command:
    ```bash
    python -m streamlit run app.py
    ```
    This command is the most reliable way to run the app, as it doesn't depend on your system's PATH configuration.

    Alternatively, you can use:
    ```bash
    streamlit run app.py
    ```

    The application should open in a new tab in your web browser.

## Troubleshooting

### `streamlit: command not found` or `python: command not found`

This error means the command is not in your system's PATH.

1.  **Ensure Python is installed and in your PATH:** You can check this by typing `python --version` or `python3 --version`. If you get an error, you may need to reinstall Python, making sure to check the "Add Python to PATH" option during installation.
2.  **Use the `python -m` trick:** The command `python -m streamlit run app.py` should work even if the `Scripts` directory is not in your PATH. This is the recommended way to run the app.
3.  **Activate your virtual environment:** If you created a virtual environment, make sure it's activated before you run the install and run commands. Activation temporarily adds the project's specific Python and script directories to your PATH.
