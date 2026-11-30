// Starter list for the District Church maintenance checklist.
// Loaded once from the Setup page; after that, edit everything in Setup.
window.SEED = {
 "schema": 1,
 "org": "The District Church",
 "types": [
  {
   "id": "ty_room",
   "name": "Classroom / office",
   "tasks": [
    {
     "id": "tt_room_1",
     "name": "Light fixtures and bulbs working",
     "every": 7
    },
    {
     "id": "tt_room_2",
     "name": "Door, hardware and closer working; latches properly",
     "every": 7
    },
    {
     "id": "tt_room_3",
     "name": "Ceiling tiles: no stains, sags or gaps",
     "every": 7
    },
    {
     "id": "tt_room_4",
     "name": "Floor: no trip hazards or damage",
     "every": 7
    },
    {
     "id": "tt_room_5",
     "name": "Light switches and outlets working",
     "every": 30
    },
    {
     "id": "tt_room_6",
     "name": "Windows and locks operate",
     "every": 30
    },
    {
     "id": "tt_room_7",
     "name": "HVAC vents and returns unobstructed, airflow OK",
     "every": 30
    },
    {
     "id": "tt_room_8",
     "name": "Walls and ceiling: no signs of water damage or mold",
     "every": 91
    },
    {
     "id": "tt_room_9",
     "name": "Shelving and wall-mounted items secure",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_kids",
   "name": "Children's room",
   "tasks": [
    {
     "id": "tt_kids_1",
     "name": "Light fixtures and bulbs working",
     "every": 7
    },
    {
     "id": "tt_kids_2",
     "name": "Door, hardware and closer working; finger guards OK",
     "every": 7
    },
    {
     "id": "tt_kids_3",
     "name": "Outlet safety covers in place",
     "every": 7
    },
    {
     "id": "tt_kids_4",
     "name": "Ceiling tiles: no stains, sags or gaps",
     "every": 7
    },
    {
     "id": "tt_kids_5",
     "name": "Floor: no trip hazards or damage",
     "every": 7
    },
    {
     "id": "tt_kids_6",
     "name": "Exterior egress door opens and latches (if room has one)",
     "every": 7
    },
    {
     "id": "tt_kids_7",
     "name": "Light switches and outlets working",
     "every": 30
    },
    {
     "id": "tt_kids_8",
     "name": "Windows and locks operate",
     "every": 30
    },
    {
     "id": "tt_kids_9",
     "name": "HVAC vents and returns unobstructed, airflow OK",
     "every": 30
    },
    {
     "id": "tt_kids_10",
     "name": "Shelving and wall-mounted items secure",
     "every": 91
    },
    {
     "id": "tt_kids_11",
     "name": "Walls and ceiling: no signs of water damage or mold",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_restroom",
   "name": "Restroom (multi-stall)",
   "tasks": [
    {
     "id": "tt_restroom_1",
     "name": "Lights working",
     "every": 7
    },
    {
     "id": "tt_restroom_2",
     "name": "Exhaust fan runs",
     "every": 7
    },
    {
     "id": "tt_restroom_3",
     "name": "Faucets and flush valves: no leaks, flush properly",
     "every": 7
    },
    {
     "id": "tt_restroom_4",
     "name": "Sinks drain freely",
     "every": 7
    },
    {
     "id": "tt_restroom_5",
     "name": "Stall doors, latches and partitions secure",
     "every": 7
    },
    {
     "id": "tt_restroom_6",
     "name": "Supply lines and traps under sinks: no leaks",
     "every": 30
    },
    {
     "id": "tt_restroom_7",
     "name": "Fixtures secure to wall/floor; no rocking toilets",
     "every": 30
    },
    {
     "id": "tt_restroom_8",
     "name": "GFCI outlets test and reset",
     "every": 91
    },
    {
     "id": "tt_restroom_9",
     "name": "Exhaust fan grille clean, airflow OK",
     "every": 91
    },
    {
     "id": "tt_restroom_10",
     "name": "Caulk and grout at fixtures intact",
     "every": 91
    },
    {
     "id": "tt_restroom_11",
     "name": "Exercise fixture shutoff valves",
     "every": 365
    }
   ]
  },
  {
   "id": "ty_single",
   "name": "Restroom (single stall)",
   "tasks": [
    {
     "id": "tt_single_1",
     "name": "Lights working",
     "every": 7
    },
    {
     "id": "tt_single_2",
     "name": "Exhaust fan runs",
     "every": 7
    },
    {
     "id": "tt_single_3",
     "name": "Faucet and flush valve: no leaks, flushes properly",
     "every": 7
    },
    {
     "id": "tt_single_4",
     "name": "Sink drains freely",
     "every": 7
    },
    {
     "id": "tt_single_5",
     "name": "Door lock works",
     "every": 7
    },
    {
     "id": "tt_single_6",
     "name": "Supply lines and trap under sink: no leaks",
     "every": 30
    },
    {
     "id": "tt_single_7",
     "name": "Grab bars and fixtures secure",
     "every": 30
    },
    {
     "id": "tt_single_8",
     "name": "GFCI outlet tests and resets",
     "every": 91
    },
    {
     "id": "tt_single_9",
     "name": "Exhaust fan grille clean, airflow OK",
     "every": 91
    },
    {
     "id": "tt_single_10",
     "name": "Exercise fixture shutoff valves",
     "every": 365
    }
   ]
  },
  {
   "id": "ty_storage",
   "name": "Storage / closet",
   "tasks": [
    {
     "id": "tt_storage_1",
     "name": "Light working",
     "every": 30
    },
    {
     "id": "tt_storage_2",
     "name": "Door and lock work",
     "every": 30
    },
    {
     "id": "tt_storage_3",
     "name": "No leaks, stains or water damage",
     "every": 30
    },
    {
     "id": "tt_storage_4",
     "name": "Clear of anything blocking panels, valves or equipment",
     "every": 91
    },
    {
     "id": "tt_storage_5",
     "name": "Shelving secure; nothing stored unsafely high",
     "every": 91
    },
    {
     "id": "tt_storage_6",
     "name": "No signs of pests",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_hall",
   "name": "Hall / foyer / stairwell",
   "tasks": [
    {
     "id": "tt_hall_1",
     "name": "Lights working",
     "every": 7
    },
    {
     "id": "tt_hall_2",
     "name": "Exit signs lit",
     "every": 7
    },
    {
     "id": "tt_hall_3",
     "name": "Path of egress clear",
     "every": 7
    },
    {
     "id": "tt_hall_4",
     "name": "Floor and stair treads: no trip hazards",
     "every": 7
    },
    {
     "id": "tt_hall_5",
     "name": "Handrails secure",
     "every": 30
    },
    {
     "id": "tt_hall_6",
     "name": "Emergency lights: push-test",
     "every": 30
    },
    {
     "id": "tt_hall_7",
     "name": "Ceiling: no stains or damage",
     "every": 30
    },
    {
     "id": "tt_hall_8",
     "name": "Emergency lights: 30-second battery test",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_door",
   "name": "Entrance / exit",
   "tasks": [
    {
     "id": "tt_door_1",
     "name": "Door closes and latches; closer working",
     "every": 7
    },
    {
     "id": "tt_door_2",
     "name": "Panic hardware / lock works",
     "every": 7
    },
    {
     "id": "tt_door_3",
     "name": "Exit sign lit",
     "every": 7
    },
    {
     "id": "tt_door_4",
     "name": "Exterior light over door working",
     "every": 30
    },
    {
     "id": "tt_door_5",
     "name": "Weatherstripping and threshold intact",
     "every": 30
    },
    {
     "id": "tt_door_6",
     "name": "Hinges and strike plate tight",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_assembly",
   "name": "Sanctuary / large hall",
   "tasks": [
    {
     "id": "tt_assembly_1",
     "name": "Light fixtures and bulbs working",
     "every": 7
    },
    {
     "id": "tt_assembly_2",
     "name": "Exit signs lit",
     "every": 7
    },
    {
     "id": "tt_assembly_3",
     "name": "Doors and panic hardware work",
     "every": 7
    },
    {
     "id": "tt_assembly_4",
     "name": "Aisles and exits clear",
     "every": 7
    },
    {
     "id": "tt_assembly_5",
     "name": "Emergency lights: push-test",
     "every": 30
    },
    {
     "id": "tt_assembly_6",
     "name": "HVAC vents and returns unobstructed",
     "every": 30
    },
    {
     "id": "tt_assembly_7",
     "name": "Ceiling and walls: no stains or water damage",
     "every": 30
    },
    {
     "id": "tt_assembly_8",
     "name": "Light switches and outlets working",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_kitchen",
   "name": "Kitchen",
   "tasks": [
    {
     "id": "tt_kitchen_1",
     "name": "Lights working",
     "every": 7
    },
    {
     "id": "tt_kitchen_2",
     "name": "Sinks and faucets: no leaks, drain freely",
     "every": 7
    },
    {
     "id": "tt_kitchen_3",
     "name": "Refrigerator / freezer at temperature",
     "every": 7
    },
    {
     "id": "tt_kitchen_4",
     "name": "Supply lines and traps under sinks: no leaks",
     "every": 30
    },
    {
     "id": "tt_kitchen_5",
     "name": "GFCI outlets test and reset",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_mech",
   "name": "Mechanical / HVAC closet",
   "tasks": [
    {
     "id": "tt_mech_1",
     "name": "Light working",
     "every": 30
    },
    {
     "id": "tt_mech_2",
     "name": "Nothing stored in front of unit, return or panel",
     "every": 30
    },
    {
     "id": "tt_mech_3",
     "name": "No water on floor; condensate pan dry",
     "every": 30
    },
    {
     "id": "tt_mech_4",
     "name": "Door and lock work",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_exterior",
   "name": "Exterior / grounds area",
   "tasks": [
    {
     "id": "tt_exterior_1",
     "name": "Site and pole lights working",
     "every": 30
    },
    {
     "id": "tt_exterior_2",
     "name": "Walkways: no trip hazards",
     "every": 30
    },
    {
     "id": "tt_exterior_3",
     "name": "Drainage OK; no standing water",
     "every": 91
    }
   ]
  },
  {
   "id": "ty_bldg",
   "name": "Building-wide",
   "tasks": [
    {
     "id": "tt_bldg_1",
     "name": "Fire extinguishers: gauge in green, pin and tag in place, mounted",
     "every": 30
    },
    {
     "id": "tt_bldg_2",
     "name": "Emergency and exit lights: push-test all",
     "every": 30
    },
    {
     "id": "tt_bldg_3",
     "name": "Exterior doors: weatherstripping, locks, closers",
     "every": 30
    },
    {
     "id": "tt_bldg_4",
     "name": "Visible plumbing supply lines and drains: no leaks",
     "every": 30
    },
    {
     "id": "tt_bldg_5",
     "name": "Gutters and downspouts clear",
     "every": 91
    },
    {
     "id": "tt_bldg_6",
     "name": "Roof and flashing: visible damage from ground",
     "every": 91
    },
    {
     "id": "tt_bldg_7",
     "name": "Emergency lights: 30-second battery test (all units)",
     "every": 91
    },
    {
     "id": "tt_bldg_8",
     "name": "Fire extinguishers: professional service and re-tag",
     "every": 365
    },
    {
     "id": "tt_bldg_9",
     "name": "Emergency lights: 90-minute annual test",
     "every": 365
    },
    {
     "id": "tt_bldg_10",
     "name": "Evacuation plan posted and current",
     "every": 365
    }
   ]
  }
 ],
 "buildings": [
  {
   "id": "bd089",
   "name": "Main Building (Sanctuary)",
   "notes": "",
   "floors": [
    {
     "id": "fl004",
     "name": "Building-wide",
     "rooms": [
      {
       "id": "rm003",
       "name": "Main Building (all floors)",
       "type": "ty_bldg",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as002",
         "name": "Steeple",
         "details": "Collar gaps were documented in the steeple repair photos.",
         "tasks": [
          {
           "id": "tk001",
           "name": "Steeple collar and flashing: check for gaps from ground",
           "every": 91
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "fl047",
     "name": "First floor",
     "rooms": [
      {
       "id": "rm005",
       "name": "Front foyer",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm006",
       "name": "Front entrance",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm007",
       "name": "Sanctuary",
       "type": "ty_assembly",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm008",
       "name": "Chancel / platform",
       "type": "ty_assembly",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm009",
       "name": "Single-stall restroom (formerly Bride's Room)",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm010",
       "name": "ADA single-stall restroom",
       "type": "ty_single",
       "notes": "Includes janitor's closet and small foyer into the restrooms.",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm011",
       "name": "Janitor's closet (by ADA restroom)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm012",
       "name": "Mother's Room (formerly Usher's/Deacon's Room)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm013",
       "name": "Vestibule No. 1",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm014",
       "name": "Vestibule No. 2",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm015",
       "name": "Library",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm016",
       "name": "Storage closet (formerly Prayer Room)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm020",
       "name": "Janitor / water heater area (behind chancel)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as019",
         "name": "Water heaters",
         "details": "Original plans show two 100-gallon water heaters behind the chancel. Confirm what's there now.",
         "tasks": [
          {
           "id": "tk017",
           "name": "No leaks or rust at base and fittings",
           "every": 30
          },
          {
           "id": "tk018",
           "name": "Flush tank and test pressure-relief valve",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm021",
       "name": "Rear corridor",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm027",
       "name": "First Steps classroom (formerly Choir Room)",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as026",
         "name": "Water-cooled air handler",
         "details": "Has its own drainage system. HVAC index lists 'Sanctuary Classroom' (24x24x1, thermostat in AC closet). Confirm this is that unit.",
         "tasks": [
          {
           "id": "tk022",
           "name": "Replace filter (1 @ 24x24x1)",
           "every": 90
          },
          {
           "id": "tk023",
           "name": "Drain line clear; no water on floor",
           "every": 30
          },
          {
           "id": "tk024",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk025",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm028",
       "name": "Setup team storage 1 (formerly Robes No. 1)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm029",
       "name": "Setup team storage 2 (formerly Robes No. 2)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm030",
       "name": "AC closet (between setup storage rooms)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm036",
       "name": "Storage room with Counselor's Office air handler (formerly Music)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as035",
         "name": "Counselor's Office air handler",
         "details": "Serves the Counselor's Office (formerly Pastor's Study). 2-ton heat pump per original plans.",
         "tasks": [
          {
           "id": "tk031",
           "name": "Replace filter (1 @ 12x24x1)",
           "every": 90
          },
          {
           "id": "tk032",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk033",
           "name": "Thermostat working (in Counselor's Office)",
           "every": 30
          },
          {
           "id": "tk034",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm037",
       "name": "Counselor's Office (formerly Pastor's Study)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm038",
       "name": "Women's restroom (1st floor rear)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm039",
       "name": "Men's restroom (1st floor rear)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm046",
       "name": "Mechanical room (1st floor)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as045",
         "name": "HVAC Unit 1 (compressors 1 & 3)",
         "details": "Filters: 8 @ 20x24x2. Thermostat: #2, in Sanctuary. Location assumed. Move this item if the unit is elsewhere.",
         "tasks": [
          {
           "id": "tk040",
           "name": "Replace filters (8 @ 20x24x2)",
           "every": 90
          },
          {
           "id": "tk041",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk042",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk043",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk044",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "fl074",
     "name": "Second floor",
     "rooms": [
      {
       "id": "rm048",
       "name": "Balcony",
       "type": "ty_assembly",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm049",
       "name": "Sound Room No. 1",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm050",
       "name": "Sound Room No. 2",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm051",
       "name": "Storage No. 1",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm052",
       "name": "Storage No. 2",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm053",
       "name": "Baptistry (closed in, storage only)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm054",
       "name": "Second-floor corridor and stairs",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm055",
       "name": "Lead Pastor's Office (formerly Classroom 1)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm056",
       "name": "Executive Pastor's Office (formerly Classrooms 2 & 3)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm057",
       "name": "Common staff office (formerly Women)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm058",
       "name": "Restroom in common staff office",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm059",
       "name": "Worship Pastor's Office (formerly Men)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm060",
       "name": "Restroom in Worship Pastor's Office",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm073",
       "name": "Upper mechanical room",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as066",
         "name": "HVAC Unit 2, Handler #2 (compressors 2 & 4)",
         "details": "Filters: 2 @ 16x24x2 + 6 @ 16x20x2. Thermostat: #1, in Sanctuary. Location assumed. Move this item if the unit is elsewhere.",
         "tasks": [
          {
           "id": "tk061",
           "name": "Replace filters (2 @ 16x24x2 + 6 @ 16x20x2)",
           "every": 90
          },
          {
           "id": "tk062",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk063",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk064",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk065",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        },
        {
         "id": "as072",
         "name": "HVAC Unit 2, Handler #4 (compressors 2 & 4)",
         "details": "Filters: 2 @ 16x24x2 + 6 @ 16x20x2. Thermostat: #1, in Sanctuary. Location assumed. Move this item if the unit is elsewhere.",
         "tasks": [
          {
           "id": "tk067",
           "name": "Replace filters (2 @ 16x24x2 + 6 @ 16x20x2)",
           "every": 90
          },
          {
           "id": "tk068",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk069",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk070",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk071",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "fl082",
     "name": "Third floor",
     "rooms": [
      {
       "id": "rm075",
       "name": "Sound Room No. 1 (3rd floor)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm076",
       "name": "Sound Room No. 2 (3rd floor)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm077",
       "name": "Storage No. 1-4 (3rd floor)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm078",
       "name": "Third-floor corridor and stairs",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm079",
       "name": "Card Room (formerly Classroom 1)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm080",
       "name": "Woven Room (formerly Classrooms 2 & 3)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm081",
       "name": "Operation Christmas Child packing room (formerly Classrooms 4 & 5)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl088",
     "name": "Exterior",
     "rooms": [
      {
       "id": "rm087",
       "name": "Rear of building: irrigation well",
       "type": "ty_exterior",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as086",
         "name": "Irrigation well pump and shutoff valve",
         "details": "On the back side of the main sanctuary building.",
         "tasks": [
          {
           "id": "tk083",
           "name": "Pump runs; no leaks at head or fittings",
           "every": 30
          },
          {
           "id": "tk084",
           "name": "Exercise well shutoff valve",
           "every": 91
          },
          {
           "id": "tk085",
           "name": "Irrigation zones run; no broken heads",
           "every": 91
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "bd151",
   "name": "Original Chapel",
   "notes": "",
   "floors": [
    {
     "id": "fl091",
     "name": "Building-wide",
     "rooms": [
      {
       "id": "rm090",
       "name": "Chapel (all floors)",
       "type": "ty_bldg",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl131",
     "name": "First floor",
     "rooms": [
      {
       "id": "rm092",
       "name": "Fellowship hall foyer",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm093",
       "name": "Men's single-stall restroom (in foyer)",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm099",
       "name": "Secondary fellowship hall room",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as098",
         "name": "Breaker panel (updated)",
         "details": "",
         "tasks": [
          {
           "id": "tk094",
           "name": "36 in. clear in front; cover closed",
           "every": 30
          },
          {
           "id": "tk095",
           "name": "No heat, buzzing, scorch marks or burning smell",
           "every": 30
          },
          {
           "id": "tk096",
           "name": "Directory legible and current",
           "every": 365
          },
          {
           "id": "tk097",
           "name": "Licensed electrician inspection",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm100",
       "name": "Main fellowship hall",
       "type": "ty_assembly",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm101",
       "name": "Courtyard egress (fellowship hall)",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm102",
       "name": "Storage under chapel steps",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm111",
       "name": "Main kitchen",
       "type": "ty_kitchen",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as106",
         "name": "Range hood fire suppression system",
         "details": "Commercial hood over the propane range.",
         "tasks": [
          {
           "id": "tk103",
           "name": "Gauge in green; nozzle caps and fusible links in place; tag current",
           "every": 30
          },
          {
           "id": "tk104",
           "name": "Professional inspection and re-tag",
           "every": 182
          },
          {
           "id": "tk105",
           "name": "Hood filters in place and undamaged",
           "every": 30
          }
         ]
        },
        {
         "id": "as108",
         "name": "Tea brewer / ice maker water filter",
         "details": "GE FXUTC cartridge in GX1S01R housing. Shut the water off before changing it. Throw out the first ice and tea after a change.",
         "tasks": [
          {
           "id": "tk107",
           "name": "Replace water filter cartridge (GE FXUTC)",
           "every": 90
          }
         ]
        },
        {
         "id": "as110",
         "name": "Propane range",
         "details": "Fed from the propane tank outside the chapel (Sharp Energy).",
         "tasks": [
          {
           "id": "tk109",
           "name": "Burners light normally; no gas smell",
           "every": 30
          }
         ]
        }
       ]
      },
      {
       "id": "rm112",
       "name": "Entrance from courtyard",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm121",
       "name": "Storage closet (main panel and water heater)",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as117",
         "name": "Main breaker panel",
         "details": "",
         "tasks": [
          {
           "id": "tk113",
           "name": "36 in. clear in front; cover closed",
           "every": 30
          },
          {
           "id": "tk114",
           "name": "No heat, buzzing, scorch marks or burning smell",
           "every": 30
          },
          {
           "id": "tk115",
           "name": "Directory legible and current",
           "every": 365
          },
          {
           "id": "tk116",
           "name": "Licensed electrician inspection",
           "every": 365
          }
         ]
        },
        {
         "id": "as120",
         "name": "Chapel water heater",
         "details": "",
         "tasks": [
          {
           "id": "tk118",
           "name": "No leaks or rust at base and fittings",
           "every": 30
          },
          {
           "id": "tk119",
           "name": "Flush tank and test pressure-relief valve",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm122",
       "name": "Entrance from rear parking lot",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm129",
       "name": "HVAC closet and storage (Unit 2)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as128",
         "name": "Chapel HVAC Unit 2",
         "details": "Filters: 4 @ 16x24x2. Thermostat: Main Fellowship Hall, 1st floor.",
         "tasks": [
          {
           "id": "tk123",
           "name": "Replace filters (4 @ 16x24x2)",
           "every": 90
          },
          {
           "id": "tk124",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk125",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk126",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk127",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm130",
       "name": "Women's single-stall restroom",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl142",
     "name": "Second floor",
     "rooms": [
      {
       "id": "rm132",
       "name": "Main chapel sanctuary",
       "type": "ty_assembly",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm139",
       "name": "Vestry (Unit 1)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as138",
         "name": "Chapel HVAC Unit 1",
         "details": "Filters: 8 @ 15x20x2. Thermostat: On the handler, 2nd floor.",
         "tasks": [
          {
           "id": "tk133",
           "name": "Replace filters (8 @ 15x20x2)",
           "every": 90
          },
          {
           "id": "tk134",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk135",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk136",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk137",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm140",
       "name": "Vestry men's single-stall restroom",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm141",
       "name": "Vestry women's single-stall restroom",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl150",
     "name": "Exterior",
     "rooms": [
      {
       "id": "rm149",
       "name": "Outside the chapel",
       "type": "ty_exterior",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as144",
         "name": "Propane tank (Sharp Energy)",
         "details": "Level is monitored wirelessly by Sharp Energy, 888-742-7740.",
         "tasks": [
          {
           "id": "tk143",
           "name": "Tank, regulator and line: no damage or gas smell; area clear",
           "every": 30
          }
         ]
        },
        {
         "id": "as148",
         "name": "Condensate drain pump (Units 1 & 2)",
         "details": "Pumps condensate from Chapel Units 1 and 2 to the drain field between the chapel and Manchester Road.",
         "tasks": [
          {
           "id": "tk145",
           "name": "Pump runs; no standing water or overflow",
           "every": 30
          },
          {
           "id": "tk146",
           "name": "Discharge line intact; outlet at drain field clear",
           "every": 91
          },
          {
           "id": "tk147",
           "name": "Clean pump reservoir and check float",
           "every": 182
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "bd245",
   "name": "District Kids (DK) Building",
   "notes": "",
   "floors": [
    {
     "id": "fl153",
     "name": "Building-wide",
     "rooms": [
      {
       "id": "rm152",
       "name": "DK building (all floors)",
       "type": "ty_bldg",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl202",
     "name": "First floor",
     "rooms": [
      {
       "id": "rm154",
       "name": "Nursery 1",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm155",
       "name": "Kitchenette",
       "type": "ty_kitchen",
       "notes": "Fridge and sink. The unisex restroom here is not currently operational.",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm156",
       "name": "Kitchenette unisex restroom (not operational)",
       "type": "",
       "notes": "Out of service. Add tasks here when it's back in use.",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm159",
       "name": "Janitorial closet",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as158",
         "name": "Janitor sink",
         "details": "",
         "tasks": [
          {
           "id": "tk157",
           "name": "Faucet and drain: no leaks",
           "every": 30
          }
         ]
        }
       ]
      },
      {
       "id": "rm160",
       "name": "3s & 4s room",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm161",
       "name": "Exit to service stairwell / rear parking lot",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm162",
       "name": "Exit to courtyard",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm165",
       "name": "Nursery hall",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as164",
         "name": "Hall sink",
         "details": "",
         "tasks": [
          {
           "id": "tk163",
           "name": "No drips; drains freely; under-sink connections dry",
           "every": 7
          }
         ]
        }
       ]
      },
      {
       "id": "rm166",
       "name": "Babies room",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm167",
       "name": "Ones room",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm168",
       "name": "Twos room",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm169",
       "name": "Boys single-stall restroom",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm170",
       "name": "Girls single-stall restroom",
       "type": "ty_single",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm171",
       "name": "Main entrance foyer",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm172",
       "name": "DK storage room",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm173",
       "name": "DK work room",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm178",
       "name": "DK leadership office",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as177",
         "name": "DK offices air handler",
         "details": "Filter: 1 @ 16x20x1. Location to confirm.",
         "tasks": [
          {
           "id": "tk174",
           "name": "Replace filter (1 @ 16x20x1)",
           "every": 90
          },
          {
           "id": "tk175",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk176",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm179",
       "name": "DK staff meeting room",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm180",
       "name": "Staff print and mail room",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm181",
       "name": "Men's restroom (1st floor)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm182",
       "name": "Women's restroom (1st floor)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm183",
       "name": "Side entrance to breezeway / green space",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm201",
       "name": "Building maintenance room (exterior access)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as189",
         "name": "DK HVAC Unit 1",
         "details": "Filters: 4 @ 16x24x2. Thermostat: 3s & 4s room.",
         "tasks": [
          {
           "id": "tk184",
           "name": "Replace filters (4 @ 16x24x2)",
           "every": 90
          },
          {
           "id": "tk185",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk186",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk187",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk188",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        },
        {
         "id": "as194",
         "name": "Breaker panels (entire building)",
         "details": "Panel upgrades were flagged in June 2026.",
         "tasks": [
          {
           "id": "tk190",
           "name": "36 in. clear in front; cover closed",
           "every": 30
          },
          {
           "id": "tk191",
           "name": "No heat, buzzing, scorch marks or burning smell",
           "every": 30
          },
          {
           "id": "tk192",
           "name": "Directory legible and current",
           "every": 365
          },
          {
           "id": "tk193",
           "name": "Licensed electrician inspection",
           "every": 365
          }
         ]
        },
        {
         "id": "as197",
         "name": "Washer and dryer",
         "details": "",
         "tasks": [
          {
           "id": "tk195",
           "name": "Washer hoses: no bulging or leaks",
           "every": 91
          },
          {
           "id": "tk196",
           "name": "Dryer vent and lint duct clear",
           "every": 91
          }
         ]
        },
        {
         "id": "as200",
         "name": "Commercial stainless refrigerator",
         "details": "",
         "tasks": [
          {
           "id": "tk198",
           "name": "Holding temperature; door gaskets seal",
           "every": 7
          },
          {
           "id": "tk199",
           "name": "Condenser coils clean",
           "every": 91
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "fl222",
     "name": "Second floor",
     "rooms": [
      {
       "id": "rm203",
       "name": "Elementary 1 (closets 1-4)",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm204",
       "name": "Elementary 2 (closets 1-4)",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm205",
       "name": "Elementary 3 (closets 1-2)",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm206",
       "name": "Hall storage closets 1-2",
       "type": "ty_storage",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm213",
       "name": "HVAC closet (Unit 2)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as212",
         "name": "DK HVAC Unit 2",
         "details": "Filters: 4 @ 16x24x2. Thermostat: Mechanical room, 2nd floor.",
         "tasks": [
          {
           "id": "tk207",
           "name": "Replace filters (4 @ 16x24x2)",
           "every": 90
          },
          {
           "id": "tk208",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk209",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk210",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk211",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm214",
       "name": "Elementary 4",
       "type": "ty_kids",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm215",
       "name": "Men's restroom (2nd floor)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm216",
       "name": "Women's restroom (2nd floor)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm219",
       "name": "Second-floor hall",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as218",
         "name": "Water tower",
         "details": "",
         "tasks": [
          {
           "id": "tk217",
           "name": "Visual check: leaks, corrosion, pipe connections",
           "every": 91
          }
         ]
        }
       ]
      },
      {
       "id": "rm220",
       "name": "Egress to service stairwell (2nd floor)",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm221",
       "name": "Closed breezeway to chapel vestry",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl239",
     "name": "Third floor",
     "rooms": [
      {
       "id": "rm223",
       "name": "Room 1 (closets 1-4)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm224",
       "name": "Room 2 (closets 1-4)",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm225",
       "name": "Room 3",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm226",
       "name": "Room 4",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm227",
       "name": "Room 5",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm234",
       "name": "HVAC closet (Unit 3)",
       "type": "ty_mech",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as233",
         "name": "DK HVAC Unit 3",
         "details": "Filters: 4 @ 16x24x2. Thermostat: Mechanical room, 3rd floor.",
         "tasks": [
          {
           "id": "tk228",
           "name": "Replace filters (4 @ 16x24x2)",
           "every": 90
          },
          {
           "id": "tk229",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk230",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk231",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk232",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm235",
       "name": "Men's restroom (3rd floor)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm236",
       "name": "Women's restroom (3rd floor)",
       "type": "ty_restroom",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm237",
       "name": "Third-floor hall",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm238",
       "name": "Egress to service stairwell (3rd floor)",
       "type": "ty_door",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl244",
     "name": "Service stairwell",
     "rooms": [
      {
       "id": "rm243",
       "name": "Service stairwell",
       "type": "ty_hall",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as242",
         "name": "Electronic stair lift",
         "details": "From the June 2026 checklists. Delete if no longer in service.",
         "tasks": [
          {
           "id": "tk240",
           "name": "Test operation and safety stops",
           "every": 30
          },
          {
           "id": "tk241",
           "name": "Professional inspection / certification",
           "every": 365
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "bd257",
   "name": "Activities Building",
   "notes": "Only the HVAC unit is known so far. Add the rooms in Setup.",
   "floors": [
    {
     "id": "fl247",
     "name": "Building-wide",
     "rooms": [
      {
       "id": "rm246",
       "name": "Activities Building",
       "type": "ty_bldg",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl256",
     "name": "Main floor",
     "rooms": [
      {
       "id": "rm248",
       "name": "Main room",
       "type": "ty_assembly",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm255",
       "name": "Counter area",
       "type": "ty_room",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as254",
         "name": "Activities main unit",
         "details": "Filters: 1 @ 19-7/8 x 21-1/2 x 1 (non-standard size). Thermostat: Wall behind counter.",
         "tasks": [
          {
           "id": "tk249",
           "name": "Replace filters (1 @ 19-7/8 x 21-1/2 x 1 (non-standard size))",
           "every": 90
          },
          {
           "id": "tk250",
           "name": "Condensate drain: vinegar treatment",
           "every": 182
          },
          {
           "id": "tk251",
           "name": "Fan motor belt: inspect for wear and tension",
           "every": 91
          },
          {
           "id": "tk252",
           "name": "Thermostat working and holding setpoint",
           "every": 30
          },
          {
           "id": "tk253",
           "name": "Contractor service (full inspection)",
           "every": 365
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "bd292",
   "name": "Grounds & Site",
   "notes": "",
   "floors": [
    {
     "id": "fl275",
     "name": "Courtyard (between chapel and DK)",
     "rooms": [
      {
       "id": "rm269",
       "name": "Courtyard septic system",
       "type": "",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as262",
         "name": "Septic tank risers (6 lids) and cleanouts",
         "details": "Six green riser lids in a line with two cleanouts between them. Lid 1 is at the Blanding Blvd end. One cleanout sits tilted but is fixed that way.",
         "tasks": [
          {
           "id": "tk258",
           "name": "All 6 lids seated and screwed down; none cracked",
           "every": 30
          },
          {
           "id": "tk259",
           "name": "Ground around lids: no soggy spots, sinking or odor",
           "every": 30
          },
          {
           "id": "tk260",
           "name": "Cleanout caps on and intact",
           "every": 30
          },
          {
           "id": "tk261",
           "name": "Septic contractor service / pump-out",
           "every": 365
          }
         ]
        },
        {
         "id": "as268",
         "name": "CSI Controls duplex pump control panel",
         "details": "On the chapel wall. Floats: 1 off, 2 lead on, 3 lag on / filter alarm (handwritten: 'alarm to tank to let you know when filter is stopped up', 5-20-2021), 4 high level.",
         "tasks": [
          {
           "id": "tk263",
           "name": "Alarm toggle: TEST sounds horn and light, then back to ON",
           "every": 30
          },
          {
           "id": "tk264",
           "name": "Both pump switches on AUTO; breakers on",
           "every": 30
          },
          {
           "id": "tk265",
           "name": "Panel door latched; inside dry, no insects",
           "every": 30
          },
          {
           "id": "tk266",
           "name": "Pump run lights come on during a cycle (watch one cycle)",
           "every": 91
          },
          {
           "id": "tk267",
           "name": "Effluent filter cleaned (septic contractor)",
           "every": 365
          }
         ]
        }
       ]
      },
      {
       "id": "rm273",
       "name": "Playground",
       "type": "",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as272",
         "name": "Play structure and slide",
         "details": "",
         "tasks": [
          {
           "id": "tk270",
           "name": "No loose bolts, splinters, cracks or sharp edges",
           "every": 30
          },
          {
           "id": "tk271",
           "name": "Ground cover under structure adequate",
           "every": 91
          }
         ]
        }
       ]
      },
      {
       "id": "rm274",
       "name": "Courtyard walks and lighting",
       "type": "ty_exterior",
       "notes": "",
       "skip": [],
       "assets": []
      }
     ]
    },
    {
     "id": "fl282",
     "name": "Green space (Sanctuary / DK)",
     "rooms": [
      {
       "id": "rm281",
       "name": "Front restrooms septic system",
       "type": "",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as280",
         "name": "Grinder pump and Liberty Pumps ALM-2W alarm",
         "details": "Serves the new front restrooms of the main sanctuary. Discharge pipe loops through a 2 in. check valve into the tank lid under the mulch, inside the metal enclosure.",
         "tasks": [
          {
           "id": "tk276",
           "name": "Alarm POWER ON light lit; TEST/SILENCE button sounds alarm",
           "every": 30
          },
          {
           "id": "tk277",
           "name": "Discharge loop and check valve: no leaks; fittings and clamp tight",
           "every": 30
          },
          {
           "id": "tk278",
           "name": "Tank lid secure; no odor or soggy ground",
           "every": 30
          },
          {
           "id": "tk279",
           "name": "Grinder pump service (septic contractor)",
           "every": 365
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "id": "fl291",
     "name": "Site",
     "rooms": [
      {
       "id": "rm283",
       "name": "Drain field (chapel to Manchester Road)",
       "type": "ty_exterior",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm284",
       "name": "Parking lots and site lighting",
       "type": "ty_exterior",
       "notes": "",
       "skip": [],
       "assets": []
      },
      {
       "id": "rm287",
       "name": "Dumpster pad",
       "type": "ty_exterior",
       "notes": "",
       "skip": [],
       "assets": [
        {
         "id": "as286",
         "name": "Dumpster enclosure",
         "details": "",
         "tasks": [
          {
           "id": "tk285",
           "name": "Pad and enclosure intact; gate latches",
           "every": 30
          }
         ]
        }
       ]
      },
      {
       "id": "rm290",
       "name": "Detached two-car garage",
       "type": "ty_storage",
       "notes": "Stores church items and facilities items.",
       "skip": [],
       "assets": [
        {
         "id": "as289",
         "name": "Garage door",
         "details": "",
         "tasks": [
          {
           "id": "tk288",
           "name": "Opens, closes and locks; no roof leaks inside",
           "every": 30
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  }
 ],
 "vendors": [
  {
   "id": "vn_sharp",
   "name": "Sharp Energy (propane)",
   "phone": "888-742-7740",
   "notes": "Monitors the chapel propane tank wirelessly."
  }
 ]
};
