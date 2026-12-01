const ROBOTS = {
  "Robot 01": {
    "line": "Line A",
    "status": "Stopped",
    "temperature": 86,
    "location_lock": "Fixed",
    "faults": [
      {
        "title": "Abnormal movement detected",
        "severity": "High",
        "part": "Joint 1",
        "time": "05:02 AM",
        "description": "Unexpected movement was detected at Joint 1.",
        "action": "Keep a safe distance and notify responsible personnel."
      },
      {
        "title": "Temperature warning",
        "severity": "Warning",
        "part": "Joint 3",
        "time": "05:04 AM",
        "description": "The simulated joint temperature exceeds its normal range.",
        "action": "Avoid touching the robot and contact maintenance personnel."
      }
    ]
  },
  "Robot 02": {
    "line": "Line A",
    "status": "Running",
    "temperature": 42,
    "location_lock": "Fixed",
    "faults": []
  },
  "Robot 03": {
    "line": "Line B",
    "status": "Stopped",
    "temperature": 45,
    "location_lock": "Fixed",
    "faults": [
      {
        "title": "Communication fault",
        "severity": "High",
        "part": "Controller",
        "time": "05:06 AM",
        "description": "Communication with the robot controller has been interrupted.",
        "action": "Stay clear of the robot and notify authorized personnel."
      }
    ]
  },
  "Robot 04": {
    "line": "Line B",
    "status": "Idle",
    "temperature": 35,
    "location_lock": "Fixed",
    "faults": []
  }
};
