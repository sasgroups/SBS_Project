// services/realsenseService.js
const { exec } = require('child_process');
const path = require('path');

function getRealSenseStatus() {
    return new Promise((resolve, reject) => {
        const pythonScript = path.join(__dirname, '../realsense_status.py');
        
        exec(`python3 ${pythonScript}`, (error, stdout, stderr) => {
            if (error) {
                console.error('❌ Error running RealSense script:', error);
                resolve({
                    camera_name: "Intel RealSense D435i",
                    status: "Script Error ⚠️",
                    serial_number: "N/A",
                    firmware_version: "N/A",
                    connected: false
                });
                return;
            }
            
            if (stderr) {
                console.error('❌ Python stderr:', stderr);
            }
            
            try {
                const result = JSON.parse(stdout);
                resolve(result);
            } catch (parseError) {
                console.error('❌ Error parsing RealSense output:', parseError);
                resolve({
                    camera_name: "Intel RealSense D435i",
                    status: "Parse Error ⚠️",
                    serial_number: "N/A",
                    firmware_version: "N/A",
                    connected: false
                });
            }
        });
    });
}

module.exports = { getRealSenseStatus };