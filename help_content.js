const HELP = {
  "login": [
    "Login",
    [
      [
        "Robot Selector",
        "Select a robot to view after signing in."
      ],
      [
        "Tap to Sign In",
        "Simulate signing in with an employee card."
      ],
      [
        "Sign In",
        "Sign in with your username and password."
      ],
      [
        "Show / Hide",
        "Show or hide your password."
      ]
    ]
  ],
  "dashboard": [
    "Dashboard",
    [
      [
        "Robot Selector",
        "Switch between available robots."
      ],
      [
        "User Profile",
        "View your identity and permissions or sign out."
      ],
      [
        "View Details",
        "View information about a detected fault."
      ],
      [
        "View Safety Guide",
        "Find recommended safety actions."
      ],
      [
        "Emergency Operation",
        "Access emergency response options."
      ],
      [
        "Robot Status",
        "View the selected robot condition."
      ],
      [
        "Safety Guide",
        "View situation-based safety instructions."
      ],
      [
        "Advanced Control",
        "Restricted to authorized personnel."
      ]
    ]
  ],
  "placeholder": [
    "Page Help",
    [
      [
        "Dashboard",
        "Return to the main dashboard."
      ],
      [
        "Robot Selector",
        "Switch between available robots."
      ]
    ]
  ],
  "emergency_operation": [
    "Emergency Operation",
    [
      [
        "Back to Dashboard",
        "Return to Dashboard."
      ],
      [
        "Notify Personnel",
        "Send a simulated alert."
      ],
      [
        "Report Emergency",
        "Document an issue."
      ],
      [
        "Request Relocation",
        "Request authorized assessment."
      ]
    ]
  ],
  "notify_personnel": [
    "Notify Personnel",
    [
      [
        "Back to Emergency Operation",
        "Return without sending."
      ],
      [
        "Send Notification",
        "Send immediately."
      ],
      [
        "Schedule Non-urgent Follow-up",
        "Start a five-second cancellable countdown."
      ],
      [
        "Cancel / Undo",
        "Cancel before the follow-up is sent."
      ],
      [
        "Simulate delivery failure",
        "Test the failure and retry feedback."
      ],
      [
        "Robot Selector",
        "Locked while preparing an operation."
      ]
    ]
  ],
  "report_emergency": [
    "Report Emergency",
    [
      [
        "Back to Emergency Operation",
        "Discard unsent report and return."
      ],
      [
        "Issue Category",
        "Choose the issue type."
      ],
      [
        "Additional notes",
        "Add up to 500 characters; required for Other."
      ],
      [
        "Submit",
        "Validate and record a simulated report."
      ],
      [
        "Robot Selector",
        "Locked while preparing a report."
      ]
    ]
  ],
  "request_relocation": [
    "Request Relocation",
    [
      [
        "Back to Emergency Operation",
        "Return without submitting."
      ],
      [
        "Acknowledgment",
        "Confirm you understand no robot movement occurs."
      ],
      [
        "Submit Relocation Request",
        "Request authorized assessment."
      ],
      [
        "Robot Selector",
        "Locked while preparing a request."
      ]
    ]
  ],
  "robot_status": [
    "Robot Status",
    [
      [
        "Back to Dashboard",
        "Return to Dashboard."
      ],
      [
        "Robot Selector",
        "Switch robot information."
      ],
      [
        "View Details",
        "Read fault information."
      ],
      [
        "View Safety Guide",
        "Open safety instructions."
      ]
    ]
  ],
  "safety_guide": [
    "Safety Guide",
    [
      [
        "Back to Dashboard",
        "Return to Dashboard."
      ],
      [
        "Warning / Notify / Relocation / Shutdown",
        "Choose a situation to view guidance."
      ],
      [
        "Action button",
        "Open the related operation."
      ],
      [
        "Robot Selector",
        "Select a robot."
      ]
    ]
  ]
};

HELP.advanced_control=['Advanced Control',[['Watch Table','Read-only simulated PLC tags for the selected robot.'],['HELP','List custom console commands.'],['READ tag / READ address / READ ALL','Read simulated variables.'],['DIAG','View fault records.'],['ACK code','Confirm receipt of a fault; does not clear it.'],['Arrow Up / Down','Recall command history.'],['CLEAR','Clear console output.'],['Robot Selector','Switch to another simulated PLC.']]];
