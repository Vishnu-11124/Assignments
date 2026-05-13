function trafficController(currentSignal, isEmergencyVehicleApproaching) {

  if (isEmergencyVehicleApproaching) {
    console.log("IMMEDIATE GREEN");
    return;
  }

  switch (currentSignal.toUpperCase()) {

    case "RED":
      console.log("STOP");
      break;

    case "YELLOW":
      console.log("PREPARE TO STOP");
      break;

    case "GREEN":
      console.log("GO");
      break;

    default:
      console.log("INVALID SIGNAL");
  }
}

trafficController("RED", false);
trafficController("YELLOW", false);
trafficController("GREEN", false);
trafficController("INVALID", false);