"use strict";

// Authoritative compact index derived from the 2026 Citizens' Charter PDF.
window.CAMIGUIN_SERVICE_CATALOG = Object.freeze([
  {
    "id": "bac",
    "code": "BAC",
    "name": "Bids and Awards Committee Office",
    "description": "Public bidding, procurement review, and mode-of-procurement services.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Offices, suppliers and bidders",
    "accent": "#1769d2",
    "services": [
      {
        "name": "Conduct Public Bidding for Infrastructure Projects",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical (Multi Stage)",
        "fee": "Bid document and PhilGEPS fees may apply",
        "processingTime": "12 working days, 1 hour and 25 minutes, excluding the statutory RA 12009 timeline",
        "sourcePage": 12
      },
      {
        "name": "Procurement of Goods and Services",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical (Multi Stage)",
        "fee": "Bid document and PhilGEPS fees may apply",
        "processingTime": "19 working days, 1 hour and 55 minutes, excluding the statutory procurement timeline",
        "sourcePage": 25
      },
      {
        "name": "Conduct Public Bidding for Supply and Delivery of Consulting Services",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical (Multi Stage)",
        "fee": "Bid document and PhilGEPS fees may apply",
        "processingTime": "16 days, 7 hours and 5 minutes, excluding the statutory RA 12009 timeline",
        "sourcePage": 36
      },
      {
        "name": "Conduct Review on Purchase Requests and Determine Mode of Procurement",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "8 working days, 1 hour and 48 minutes, excluding the statutory RA 12009 timeline",
        "sourcePage": 48
      }
    ]
  },
  {
    "id": "cdh",
    "code": "CDH",
    "name": "Catarman District Hospital",
    "description": "Hospital, diagnostic, certificate, and patient-assistance services.",
    "category": "health",
    "categoryLabel": "Health",
    "audience": "Patients and families",
    "accent": "#008f98",
    "services": [
      {
        "name": "Discharged Services for Inpatients",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "3 hours and 50 minutes",
        "sourcePage": 56
      },
      {
        "name": "Dispensing of Medicines and/or Medical Supplies (Cash)",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Per hospital medicine price list",
        "processingTime": "55 minutes",
        "sourcePage": 59
      },
      {
        "name": "Emergency Services",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "3 hours and 15 minutes",
        "sourcePage": 71
      },
      {
        "name": "Issuance of Certificate of Live Birth",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱130",
        "processingTime": "1 hour and 5 minutes",
        "sourcePage": 73
      },
      {
        "name": "Issuance of Death Certificate",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱130",
        "processingTime": "1 hour and 25 minutes",
        "sourcePage": 75
      },
      {
        "name": "Issuance of Medical Certificate for any purposes except legal matters",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱130",
        "processingTime": "1 hour",
        "sourcePage": 77
      },
      {
        "name": "Issuance of Medico-legal Certificate",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "See Charter fee table; the PDF contains differing figures",
        "processingTime": "1 hour",
        "sourcePage": 79
      },
      {
        "name": "Laboratory Test Examination Services for Inpatient",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour and 55 minutes",
        "sourcePage": 81
      },
      {
        "name": "Laboratory Test Examination Services for Outpatient",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Per laboratory fee schedule",
        "processingTime": "1 hour and 30 minutes",
        "sourcePage": 83
      },
      {
        "name": "Medical Assistance for Indigent and Financially Incapacitated Patients (MAIFIP) - Inpatient",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "45 minutes",
        "sourcePage": 85
      },
      {
        "name": "Medical Assistance for Indigent and Financially Incapacitated Patients (MAIFIP) - Outpatient",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "45 minutes",
        "sourcePage": 87
      },
      {
        "name": "Outpatient Consultation and Treatment",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "56 minutes",
        "sourcePage": 89
      }
    ]
  },
  {
    "id": "opa",
    "code": "OPA",
    "name": "Office of the Provincial Administrator",
    "description": "Personnel leave, employment records, and recruitment services.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Employees and applicants",
    "accent": "#4d68c8",
    "services": [
      {
        "name": "Application for Leave",
        "serviceType": "Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "7 hours and 20 minutes",
        "sourcePage": 92
      },
      {
        "name": "Issuance of Certificate of Employment and Service Record",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour and 50 minutes",
        "sourcePage": 97
      },
      {
        "name": "Recruitment, Selection, and Placement",
        "serviceType": "Both External and Internal",
        "classification": "Complex (Multi Stage)",
        "fee": "None",
        "processingTime": "68 days, 3 hours and 10 minutes",
        "sourcePage": 99
      }
    ]
  },
  {
    "id": "opvg-sp",
    "code": "OPVG",
    "name": "Office of the Provincial Vice Governor / Sangguniang Panlalawigan",
    "description": "Accreditation, legislative review, ordinances, resolutions, and records.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "LGUs, CSOs and the public",
    "accent": "#6a51b7",
    "services": [
      {
        "name": "Request for Accreditation of Civil Society Organizations (CSOs)",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "11 working days, 1 hour and 15 minutes",
        "sourcePage": 115
      },
      {
        "name": "Request for the Validity of Appropriation Ordinances",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "31 working days, 1 hour and 45 minutes",
        "sourcePage": 117
      },
      {
        "name": "Request for the Validity of Municipal Ordinances",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "11 working days, 1 hour and 25 minutes",
        "sourcePage": 119
      },
      {
        "name": "Request for the Enactment of Ordinances",
        "serviceType": "Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "11 working days and 10 minutes",
        "sourcePage": 122
      },
      {
        "name": "Provision of Resolutions, Ordinances, and other Legislative Records",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "Reproduction fees may apply under the provincial revenue code",
        "processingTime": "50 minutes",
        "sourcePage": 125
      },
      {
        "name": "Request for Adoption of Resolutions",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "5 working days, 1 hour and 32 minutes",
        "sourcePage": 127
      }
    ]
  },
  {
    "id": "accounting",
    "code": "PAD",
    "name": "Provincial Accounting Department",
    "description": "Contract-of-service and provincial payroll processing.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Provincial personnel",
    "accent": "#7352a5",
    "services": [
      {
        "name": "Payment of Services for Contract-of-Service (COS) Workers",
        "serviceType": "Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "5 hours and 45 minutes",
        "sourcePage": 129
      },
      {
        "name": "Payroll Services for Job Order (JO) Workers",
        "serviceType": "Internal",
        "classification": "See Charter",
        "fee": "None",
        "processingTime": "5 working days, 1 hour and 5 minutes",
        "sourcePage": 135
      },
      {
        "name": "Payroll Services for Regular Employees",
        "serviceType": "Internal",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "5 working days, 1 hour and 15 minutes",
        "sourcePage": 142
      }
    ]
  },
  {
    "id": "agriculture",
    "code": "PAGRI",
    "name": "Provincial Agriculture Department",
    "description": "Seedlings, planting materials, facilities, data, and agricultural extension.",
    "category": "environment",
    "categoryLabel": "Agriculture & Environment",
    "audience": "Farmers and growers",
    "accent": "#319338",
    "services": [
      {
        "name": "Availment of Assorted Seedlings",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "3 hours and 40 minutes",
        "sourcePage": 150
      },
      {
        "name": "Availment of Solar Drying Facility",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "₱2 per sack",
        "processingTime": "1 hour and 40 minutes",
        "sourcePage": 152
      },
      {
        "name": "Request for Assorted Planting Materials",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "2 hours and 35 minutes",
        "sourcePage": 154
      },
      {
        "name": "Request for Available Agricultural Data",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "2 working days, 1 hour and 5 minutes",
        "sourcePage": 156
      },
      {
        "name": "Request for Information Education Campaign (IEC) Materials",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour and 45 minutes",
        "sourcePage": 158
      },
      {
        "name": "Technical and Agricultural Extension Services",
        "serviceType": "Both External and Internal",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "2 working days and 10 minutes",
        "sourcePage": 160
      }
    ]
  },
  {
    "id": "assessment",
    "code": "PASSD",
    "name": "Provincial Assessments Department",
    "description": "Property records, tax declarations, transfers, revisions, and appraisal.",
    "category": "revenue",
    "categoryLabel": "Revenue & Permits",
    "audience": "Property owners",
    "accent": "#7a50c6",
    "services": [
      {
        "name": "Issuance of Certificate of Property Holdings, Certified True Copy of Tax Declaration, and Improvement/No-Improvement",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱80",
        "processingTime": "4 hours and 25 minutes",
        "sourcePage": 163
      },
      {
        "name": "Issuance of Certificate of Real Property Historical Ownership",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "₱80",
        "processingTime": "5 working days, 1 hour and 25 minutes",
        "sourcePage": 166
      },
      {
        "name": "Issuance of New Tax Declaration for Newly Discovered Property (Land, Building, and Machineries)",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "2 working days and 1 hour; the minutes value is omitted in the PDF total",
        "sourcePage": 169
      },
      {
        "name": "Issuance of Tax Declaration with Annotation/Cancellation of Mortgage, Bail Bond and Other Encumbrances",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱80",
        "processingTime": "4 hours and 45 minutes",
        "sourcePage": 172
      },
      {
        "name": "Issuance of New Tax Declaration for Revision: Consolidation/Subdivision and/or Re-Classification",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "₱80",
        "processingTime": "6 days, 3 hours and 55 minutes",
        "sourcePage": 174
      },
      {
        "name": "Issuance of New Tax Declaration for Transfer of Ownership",
        "serviceType": "Both External and Internal",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "4 working days, 1 hour and 50 minutes",
        "sourcePage": 178
      },
      {
        "name": "Request for Appraisal of Land and Buildings",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "9 working days and 43 minutes",
        "sourcePage": 181
      }
    ]
  },
  {
    "id": "pdrrmo",
    "code": "PDRRMO",
    "name": "Provincial Disaster Risk Reduction and Management Office",
    "description": "Training, personnel augmentation, dredging, and hazard-mitigation requests.",
    "category": "emergency",
    "categoryLabel": "Disaster & Emergency",
    "audience": "LGUs and communities",
    "accent": "#d45135",
    "services": [
      {
        "name": "Request for Conduct of Capacity Building Training",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "35 minutes",
        "sourcePage": 184
      },
      {
        "name": "Request for Augmentation or Deployment of Personnel during Activities",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour",
        "sourcePage": 186
      },
      {
        "name": "Request for Dredging of Canals, Rivers or other Waterways and/or Cutting/Pruning of Hazardous Trees",
        "serviceType": "Both External and Internal",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "3 working days and 55 minutes",
        "sourcePage": 188
      }
    ]
  },
  {
    "id": "engineering",
    "code": "PED",
    "name": "Provincial Engineering Department",
    "description": "Equipment rental, project payments, plans, rehabilitation, and road clearances.",
    "category": "infrastructure",
    "categoryLabel": "Infrastructure",
    "audience": "LGUs and contractors",
    "accent": "#dc711d",
    "services": [
      {
        "name": "Heavy Equipment Rental Service",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Per equipment hourly rental schedule",
        "processingTime": "2 working days and 4 hours",
        "sourcePage": 191
      },
      {
        "name": "Request for Payment (Contract Projects)",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "2 working days, 11 hours and 40 minutes",
        "sourcePage": 195
      },
      {
        "name": "Request for Plans and Program of Works for Government Structures",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "19 working days, 2 hours and 55 minutes",
        "sourcePage": 203
      },
      {
        "name": "Request for Plans and Program of Works for Road Projects",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "15 working days, 3 hours and 35 minutes",
        "sourcePage": 206
      },
      {
        "name": "Request for Rehabilitation of Roads",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "8 working days, 1 hour and 5 minutes",
        "sourcePage": 209
      },
      {
        "name": "Request for Rehabilitation of Government Structures",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "29 working days, 11 hours and 5 minutes",
        "sourcePage": 211
      },
      {
        "name": "Request for Release of Retention Fee (Contract Projects)",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 working day, 3 hours and 5 minutes",
        "sourcePage": 214
      },
      {
        "name": "Issuance of Road-Right-of-Way Clearance and Cutting Permit",
        "serviceType": "Both External and Internal",
        "classification": "Complex",
        "fee": "₱330",
        "processingTime": "1 working day, 3 hours and 40 minutes",
        "sourcePage": 220
      }
    ]
  },
  {
    "id": "environment",
    "code": "PENRD",
    "name": "Provincial Environment and Natural Resources Department",
    "description": "Quarry, extraction, hauling, and sanitary-landfill transactions.",
    "category": "environment",
    "categoryLabel": "Agriculture & Environment",
    "audience": "Applicants and haulers",
    "accent": "#168568",
    "services": [
      {
        "name": "Application of Quarry Permits",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "Per quarry and environmental fee schedule",
        "processingTime": "19 working days, 3 hours and 45 minutes",
        "sourcePage": 224
      },
      {
        "name": "Issuance of Extraction and Hauling Permit",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Per extraction and hauling fee schedule",
        "processingTime": "6 hours and 10 minutes",
        "sourcePage": 229
      },
      {
        "name": "Issuance of Tipping Fee for the Camiguin Sanitary Landfill",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "₱75 per cubic meter",
        "processingTime": "30 days and 32 minutes",
        "sourcePage": 232
      }
    ]
  },
  {
    "id": "general-services",
    "code": "PGSD",
    "name": "Provincial General Services Department",
    "description": "Fuel, equipment, supplier payments, detention, and PDL transactions.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Offices, suppliers and clients",
    "accent": "#3e73a7",
    "services": [
      {
        "name": "Issuance of Fuel",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Fuel cost as applicable",
        "processingTime": "1 hour",
        "sourcePage": 235
      },
      {
        "name": "Request to use Equipment and Facilities",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "See equipment and facility terms",
        "processingTime": "1 day and 55 minutes",
        "sourcePage": 237
      },
      {
        "name": "Payment of Goods and Services",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "2 working days, 4 hours and 11 minutes",
        "sourcePage": 239
      },
      {
        "name": "Receiving and Commitment of Persons Deprived of Liberty (PDL)",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour and 15 minutes",
        "sourcePage": 248
      },
      {
        "name": "Releasing of Persons Deprived of Liberty",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "55 minutes",
        "sourcePage": 250
      },
      {
        "name": "Issuance of Certificate of Detention to Walk-In Client",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour",
        "sourcePage": 253
      }
    ]
  },
  {
    "id": "health",
    "code": "PHD",
    "name": "Provincial Health Department",
    "description": "Medical assistance medicines and medical-certificate services.",
    "category": "health",
    "categoryLabel": "Health",
    "audience": "Patients and qualified residents",
    "accent": "#0c8b9f",
    "services": [
      {
        "name": "Availment of Medicines for Medical Assistance to Indigent and Financially Incapacitated Patients (MAIFIP) Program",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "35 minutes",
        "sourcePage": 257
      },
      {
        "name": "Issuance of Medical Certificate",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical",
        "fee": "₱100",
        "processingTime": "1 hour and 30 minutes",
        "sourcePage": 259
      }
    ]
  },
  {
    "id": "pico",
    "code": "PICO",
    "name": "Provincial Information and Communication Office",
    "description": "Documentary releases, event coverage, and public-information posting.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Provincial offices",
    "accent": "#2472a8",
    "services": [
      {
        "name": "Documentary Video Releases",
        "serviceType": "Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "10 days, 1 hour and 5 minutes",
        "sourcePage": 262
      },
      {
        "name": "Media Coverage and Documentation of Events and Meetings",
        "serviceType": "Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 working day, 7 hours and 30 minutes",
        "sourcePage": 264
      },
      {
        "name": "Posting of Announcements of Events and Public Advisories",
        "serviceType": "Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 working day, 5 hours and 25 minutes",
        "sourcePage": 266
      }
    ]
  },
  {
    "id": "legal",
    "code": "PLD",
    "name": "Provincial Legal Department",
    "description": "Legal counseling, affidavits, and legal-document assistance.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Qualified clients and offices",
    "accent": "#40598f",
    "services": [
      {
        "name": "Legal Counseling Services",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "5 hours and 40 minutes",
        "sourcePage": 269
      },
      {
        "name": "Request for Affidavits and Legal Documents",
        "serviceType": "Both External and Internal",
        "classification": "Highly Technical",
        "fee": "None",
        "processingTime": "2 days, 3 hours and 10 minutes",
        "sourcePage": 271
      }
    ]
  },
  {
    "id": "planning",
    "code": "PPDD",
    "name": "Provincial Planning and Development Department",
    "description": "Development-plan, provincial-map, and GIS information requests.",
    "category": "administration",
    "categoryLabel": "Administration",
    "audience": "Offices, researchers and clients",
    "accent": "#396d84",
    "services": [
      {
        "name": "Request for a Soft Copy of Provincial Development and Physical Framework Plan (PDPFP)",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 hour",
        "sourcePage": 274
      },
      {
        "name": "Request for a Soft/Hard Copy (JPEG Format) of Available Provincial Maps and Related GIS-Based Services",
        "serviceType": "Both External and Internal",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "4 hours and 10 minutes",
        "sourcePage": 276
      }
    ]
  },
  {
    "id": "social-welfare",
    "code": "PSWDD",
    "name": "Provincial Social Welfare and Development Department",
    "description": "Crisis, shelter, medicine, and other social-welfare assistance.",
    "category": "social",
    "categoryLabel": "Social Services",
    "audience": "Individuals and families in need",
    "accent": "#d14f76",
    "services": [
      {
        "name": "Aid to Individuals in Crisis Situation (AICS)",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "2 working days, 7 hours and 45 minutes",
        "sourcePage": 279
      },
      {
        "name": "Emergency Shelter / Shelter Assistance",
        "serviceType": "External",
        "classification": "See Charter",
        "fee": "None",
        "processingTime": "2 working days, 7 hours and 45 minutes",
        "sourcePage": 289
      },
      {
        "name": "Medicine Assistance",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "5 hours and 40 minutes",
        "sourcePage": 296
      }
    ]
  },
  {
    "id": "tourism",
    "code": "PTOUR",
    "name": "Provincial Tourism Department",
    "description": "Tourism information, establishment accreditation, and pre-inspection.",
    "category": "tourism",
    "categoryLabel": "Tourism",
    "audience": "Visitors and establishments",
    "accent": "#d23b7e",
    "services": [
      {
        "name": "Issuance of Local Accreditation Certificate for Tourism Related Establishment",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "3 working days, 6 hours and 55 minutes",
        "sourcePage": 299
      },
      {
        "name": "Request for Basic Tourism Related Information",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "2 working days and 50 minutes",
        "sourcePage": 302
      },
      {
        "name": "Request for Pre-Inspection for Local Accreditation of Tourism Related Establishment",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "1 hour and 25 minutes",
        "sourcePage": 305
      }
    ]
  },
  {
    "id": "treasury",
    "code": "PTO",
    "name": "Provincial Treasury Department",
    "description": "Provincial taxes, professional tax, and delivery-vehicle payments.",
    "category": "revenue",
    "categoryLabel": "Revenue & Permits",
    "audience": "Taxpayers and operators",
    "accent": "#e48a16",
    "services": [
      {
        "name": "Payment Services on Printing & Publication and Franchise Tax",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Per provincial tax formula",
        "processingTime": "20 minutes",
        "sourcePage": 308
      },
      {
        "name": "Payment Services on Professional Tax",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱300",
        "processingTime": "20 minutes",
        "sourcePage": 310
      },
      {
        "name": "Payment Services on Tax on Delivery Van and Truck",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Permit ₱1,000; tax ₱500 per vehicle; sticker ₱50",
        "processingTime": "20 minutes",
        "sourcePage": 311
      }
    ]
  },
  {
    "id": "veterinary",
    "code": "PVD",
    "name": "Provincial Veterinary Department",
    "description": "Animal health, breeding, food safety, permits, vaccination, and farm services.",
    "category": "environment",
    "categoryLabel": "Agriculture & Environment",
    "audience": "Animal owners and farmers",
    "accent": "#24905e",
    "services": [
      {
        "name": "Animal Breeding Services (Artificial Insemination - Cattle, Carabao, Goat and Swine)",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "₱200/head for goat or swine; ₱300/head for cattle or carabao",
        "processingTime": "4 hours and 35 minutes",
        "sourcePage": 314
      },
      {
        "name": "Animal Health Services - Field",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "Per Provincial Ordinance No. 2024-39",
        "processingTime": "5 hours and 35 minutes",
        "sourcePage": 316
      },
      {
        "name": "Animal Health Services - Walk-in",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "Per Provincial Ordinance No. 2024-39",
        "processingTime": "2 hours and 35 minutes",
        "sourcePage": 319
      },
      {
        "name": "Animal Minor Surgery Services - Field",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "Per surgery fee schedule",
        "processingTime": "6 hours",
        "sourcePage": 323
      },
      {
        "name": "Animal Surgery Services - Walk-in",
        "serviceType": "External",
        "classification": "Highly Technical",
        "fee": "Per surgery fee schedule",
        "processingTime": "5 hours",
        "sourcePage": 326
      },
      {
        "name": "Availment of Farm Produce - 30 Sow-Level Techno-Demo Farm",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "Per farm-produce price list",
        "processingTime": "3 hours and 30 minutes",
        "sourcePage": 329
      },
      {
        "name": "Availment of Farm Produce - Free Range Chicken Multiplier Farm",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "Per farm-produce price list",
        "processingTime": "2 hours and 50 minutes",
        "sourcePage": 331
      },
      {
        "name": "Dog and Cat Vaccination Services",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "Rabies vaccine: none; 5-in-1: ₱450/dog",
        "processingTime": "1 hour and 5 minutes",
        "sourcePage": 333
      },
      {
        "name": "Fresh Milk Availment - Walk-In",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "₱30-₱80 depending on volume and container",
        "processingTime": "55 minutes",
        "sourcePage": 335
      },
      {
        "name": "Issuance of Governor's Permit for Incoming Animals, Animal Products, and By-Products",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "Per Provincial Ordinance No. 32-2025",
        "processingTime": "1 day, 1 hour and 50 minutes",
        "sourcePage": 337
      },
      {
        "name": "Issuance of Hog Transport Permit (HTP)",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "See Charter permit fee details",
        "processingTime": "2 hours and 10 minutes",
        "sourcePage": 339
      },
      {
        "name": "Issuance of Veterinary Health Certificates",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "Per veterinary inspection fee schedule",
        "processingTime": "1 hour and 30 minutes",
        "sourcePage": 341
      },
      {
        "name": "Livelihood Assistance through Animal Breeding Stocks Dispersal",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "1 day, 6 hours and 40 minutes",
        "sourcePage": 344
      },
      {
        "name": "Request for Clearance for Slaughter",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "₱100 per head",
        "processingTime": "4 hours and 30 minutes",
        "sourcePage": 346
      },
      {
        "name": "Request for Redemption of Confiscated Animal Commodity",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "Per redemption fee schedule",
        "processingTime": "1 hour and 40 minutes",
        "sourcePage": 348
      }
    ]
  },
  {
    "id": "peso",
    "code": "PESO",
    "name": "Public Employment Service Office",
    "description": "Review, scholarship, and student-employment programs.",
    "category": "employment",
    "categoryLabel": "Employment",
    "audience": "Students and jobseekers",
    "accent": "#d84f62",
    "services": [
      {
        "name": "Application for Free Review Programs: CSE, LET, and ALE",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "4 hours and 55 minutes",
        "sourcePage": 351
      },
      {
        "name": "Application for Scholarship Programs: Camiguin Doktor sa Probinsya and Camiguin Scholar sa Probinsya",
        "serviceType": "External",
        "classification": "Complex",
        "fee": "None",
        "processingTime": "6 hours and 15 minutes",
        "sourcePage": 353
      },
      {
        "name": "Application for Special Program for Employment of Students (SPES)",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "None",
        "processingTime": "1 day and 35 minutes",
        "sourcePage": 356
      }
    ]
  },
  {
    "id": "tourism-facilities",
    "code": "TFMG",
    "name": "Tourism Facilities Management Group",
    "description": "New and renewed lease contracts for provincial tourism facilities.",
    "category": "tourism",
    "categoryLabel": "Tourism",
    "audience": "Tourism-facility lessees",
    "accent": "#b04991",
    "services": [
      {
        "name": "Issuance of Lease Contract of the Provincial Government Tourism Facilities (New Applicant)",
        "serviceType": "External",
        "classification": "Highly technical",
        "fee": "No service fee; lease obligations are separate",
        "processingTime": "9 working days and 2 hours",
        "sourcePage": 359
      },
      {
        "name": "Issuance of Contract of Lease of the Provincial Government Tourism Facilities (Renewal)",
        "serviceType": "External",
        "classification": "Simple",
        "fee": "No service fee; lease obligations are separate",
        "processingTime": "6 hours and 40 minutes",
        "sourcePage": 364
      }
    ]
  }
]);
