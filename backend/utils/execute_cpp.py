import subprocess
import json
import os
import sys

def execute_cpp(executable_name, args):
    # Determine the absolute path to the bin directory
    # This assumes execute_cpp.py is in backend/utils/
    base_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../core/bin'))
    executable_path = os.path.join(base_path, executable_name)
    
    if os.name == 'nt':
        executable_path += '.exe'
        
    cmd = [executable_path] + args
    
    try:
        # Run the executable
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        # Parse the output as JSON
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            return {
                "status": "error", 
                "message": "Invalid JSON output from C++", 
                "raw_output": result.stdout
            }
    except subprocess.CalledProcessError as e:
        return {
            "status": "error", 
            "message": f"Execution failed with return code {e.returncode}",
            "stderr": e.stderr
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}
