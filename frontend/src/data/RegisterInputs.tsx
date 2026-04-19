import { Input } from "../types/Sidebar";

export const registerInputs: Input[][] = [
  [
    {
      subTitle: "Company information:",
      inputs: [
        {
          label: "Company country",
          size: "half",
          name: "country",
          type: "select-search",
          options: [
            { label: "Afghanistan", value: "AF" },
            { label: "Albania", value: "AL" },
            { label: "Algeria", value: "DZ" },
            { label: "Andorra", value: "AD" },
            { label: "Angola", value: "AO" },
            { label: "Antigua and Barbuda", value: "AG" },
            { label: "Argentina", value: "AR" },
            { label: "Armenia", value: "AM" },
            { label: "Australia", value: "AU" },
            { label: "Austria", value: "AT" },
            { label: "Azerbaijan", value: "AZ" },
            { label: "Bahamas", value: "BS" },
            { label: "Bahrain", value: "BH" },
            { label: "Bangladesh", value: "BD" },
            { label: "Barbados", value: "BB" },
            { label: "Belarus", value: "BY" },
            { label: "Belgium", value: "BE" },
            { label: "Belize", value: "BZ" },
            { label: "Benin", value: "BJ" },
            { label: "Bhutan", value: "BT" },
            { label: "Bolivia", value: "BO" },
            { label: "Bosnia and Herzegovina", value: "BA" },
            { label: "Botswana", value: "BW" },
            { label: "Brazil", value: "BR" },
            { label: "Brunei", value: "BN" },
            { label: "Bulgaria", value: "BG" },
            { label: "Burkina Faso", value: "BF" },
            { label: "Burundi", value: "BI" },
            { label: "Cambodia", value: "KH" },
            { label: "Cameroon", value: "CM" },
            { label: "Canada", value: "CA" },
            { label: "Cape Verde", value: "CV" },
            { label: "Central African Republic", value: "CF" },
            { label: "Chad", value: "TD" },
            { label: "Chile", value: "CL" },
            { label: "China", value: "CN" },
            { label: "Colombia", value: "CO" },
            { label: "Comoros", value: "KM" },
            { label: "Congo", value: "CG" },
            { label: "Costa Rica", value: "CR" },
            { label: "Croatia", value: "HR" },
            { label: "Cuba", value: "CU" },
            { label: "Cyprus", value: "CY" },
            { label: "Czech Republic", value: "CZ" },
            { label: "Denmark", value: "DK" },
            { label: "Djibouti", value: "DJ" },
            { label: "Dominica", value: "DM" },
            { label: "Dominican Republic", value: "DO" },
            { label: "East Timor", value: "TL" },
            { label: "Ecuador", value: "EC" },
            { label: "Egypt", value: "EG" },
            { label: "El Salvador", value: "SV" },
            { label: "Equatorial Guinea", value: "GQ" },
            { label: "Eritrea", value: "ER" },
            { label: "Estonia", value: "EE" },
            { label: "Ethiopia", value: "ET" },
            { label: "Fiji", value: "FJ" },
            { label: "Finland", value: "FI" },
            { label: "France", value: "FR" },
            { label: "Gabon", value: "GA" },
            { label: "Gambia", value: "GM" },
            { label: "Georgia", value: "GE" },
            { label: "Germany", value: "DE" },
            { label: "Ghana", value: "GH" },
            { label: "Greece", value: "GR" },
            { label: "Grenada", value: "GD" },
            { label: "Guatemala", value: "GT" },
            { label: "Guinea", value: "GN" },
            { label: "Guinea-Bissau", value: "GW" },
            { label: "Guyana", value: "GY" },
            { label: "Haiti", value: "HT" },
            { label: "Honduras", value: "HN" },
            { label: "Hungary", value: "HU" },
            { label: "Iceland", value: "IS" },
            { label: "India", value: "IN" },
            { label: "Indonesia", value: "ID" },
            { label: "Iran", value: "IR" },
            { label: "Iraq", value: "IQ" },
            { label: "Ireland", value: "IE" },
            { label: "Israel", value: "IL" },
            { label: "Italy", value: "IT" },
            { label: "Ivory Coast", value: "CI" },
            { label: "Jamaica", value: "JM" },
            { label: "Japan", value: "JP" },
            { label: "Jordan", value: "JO" },
            { label: "Kazakhstan", value: "KZ" },
            { label: "Kenya", value: "KE" },
            { label: "Kiribati", value: "KI" },
            { label: "Kuwait", value: "KW" },
            { label: "Kyrgyzstan", value: "KG" },
            { label: "Laos", value: "LA" },
            { label: "Latvia", value: "LV" },
            { label: "Lebanon", value: "LB" },
            { label: "Lesotho", value: "LS" },
            { label: "Liberia", value: "LR" },
            { label: "Libya", value: "LY" },
            { label: "Liechtenstein", value: "LI" },
            { label: "Lithuania", value: "LT" },
            { label: "Luxembourg", value: "LU" },
            { label: "Madagascar", value: "MG" },
            { label: "Malawi", value: "MW" },
            { label: "Malaysia", value: "MY" },
            { label: "Maldives", value: "MV" },
            { label: "Mali", value: "ML" },
            { label: "Malta", value: "MT" },
            { label: "Marshall Islands", value: "MH" },
            { label: "Mauritania", value: "MR" },
            { label: "Mauritius", value: "MU" },
            { label: "Mexico", value: "MX" },
            { label: "Micronesia", value: "FM" },
            { label: "Moldova", value: "MD" },
            { label: "Monaco", value: "MC" },
            { label: "Mongolia", value: "MN" },
            { label: "Montenegro", value: "ME" },
            { label: "Morocco", value: "MA" },
            { label: "Mozambique", value: "MZ" },
            { label: "Myanmar", value: "MM" },
            { label: "Namibia", value: "NA" },
            { label: "Nauru", value: "NR" },
            { label: "Nepal", value: "NP" },
            { label: "Netherlands", value: "NL" },
            { label: "New Zealand", value: "NZ" },
            { label: "Nicaragua", value: "NI" },
            { label: "Niger", value: "NE" },
            { label: "Nigeria", value: "NG" },
            { label: "North Korea", value: "KP" },
            { label: "North Macedonia", value: "MK" },
            { label: "Norway", value: "NO" },
            { label: "Oman", value: "OM" },
            { label: "Pakistan", value: "PK" },
            { label: "Palau", value: "PW" },
            { label: "Palestine", value: "PS" },
            { label: "Panama", value: "PA" },
            { label: "Papua New Guinea", value: "PG" },
            { label: "Paraguay", value: "PY" },
            { label: "Peru", value: "PE" },
            { label: "Philippines", value: "PH" },
            { label: "Poland", value: "PL" },
            { label: "Portugal", value: "PT" },
            { label: "Qatar", value: "QA" },
            { label: "Romania", value: "RO" },
            { label: "Russia", value: "RU" },
            { label: "Rwanda", value: "RW" },
            { label: "Saint Kitts and Nevis", value: "KN" },
            { label: "Saint Lucia", value: "LC" },
            { label: "Saint Vincent and the Grenadines", value: "VC" },
            { label: "Samoa", value: "WS" },
            { label: "San Marino", value: "SM" },
            { label: "Sao Tome and Principe", value: "ST" },
            { label: "Saudi Arabia", value: "SA" },
            { label: "Senegal", value: "SN" },
            { label: "Serbia", value: "RS" },
            { label: "Seychelles", value: "SC" },
            { label: "Sierra Leone", value: "SL" },
            { label: "Singapore", value: "SG" },
            { label: "Slovakia", value: "SK" },
            { label: "Slovenia", value: "SI" },
            { label: "Solomon Islands", value: "SB" },
            { label: "Somalia", value: "SO" },
            { label: "South Africa", value: "ZA" },
            { label: "South Korea", value: "KR" },
            { label: "South Sudan", value: "SS" },
            { label: "Spain", value: "ES" },
            { label: "Sri Lanka", value: "LK" },
            { label: "Sudan", value: "SD" },
            { label: "Suriname", value: "SR" },
            { label: "Sweden", value: "SE" },
            { label: "Switzerland", value: "CH" },
            { label: "Syria", value: "SY" },
            { label: "Taiwan", value: "TW" },
            { label: "Tajikistan", value: "TJ" },
            { label: "Tanzania", value: "TZ" },
            { label: "Thailand", value: "TH" },
            { label: "Togo", value: "TG" },
            { label: "Tonga", value: "TO" },
            { label: "Trinidad and Tobago", value: "TT" },
            { label: "Tunisia", value: "TN" },
            { label: "Turkey", value: "TR" },
            { label: "Turkmenistan", value: "TM" },
            { label: "Tuvalu", value: "TV" },
            { label: "Uganda", value: "UG" },
            { label: "Ukraine", value: "UA" },
            { label: "United Arab Emirates", value: "AE" },
            { label: "United Kingdom", value: "GB" },
            { label: "United States", value: "US" },
            { label: "Uruguay", value: "UY" },
            { label: "Uzbekistan", value: "UZ" },
            { label: "Vanuatu", value: "VU" },
            { label: "Vatican City", value: "VA" },
            { label: "Venezuela", value: "VE" },
            { label: "Vietnam", value: "VN" },
            { label: "Yemen", value: "YE" },
            { label: "Zambia", value: "ZM" },
            { label: "Zimbabwe", value: "ZW" },
          ],
          onValue: {
            AF: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AL: [
              {
                label: "NIPT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            DZ: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AD: [
              {
                label: "NRT (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AO: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AG: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AR: [
              {
                label: "CUIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AM: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AU: [
              {
                label: "ABN (Australian Business Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AT: [
              {
                label: "Firmenbuchnummer",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AZ: [
              {
                label: "VÖEN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BS: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BH: [
              {
                label: "CR Number (Commercial Registration)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BD: [
              {
                label: "BIN (Business Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BB: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BY: [
              {
                label: "UNP (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BE: [
              {
                label: "KBO/BCE Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BZ: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BJ: [
              {
                label: "IFU (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BT: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BO: [
              {
                label: "NIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BA: [
              {
                label: "JIB (Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BW: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BR: [
              {
                label: "CNPJ (Company Tax Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BN: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BG: [
              {
                label: "EIK/BULSTAT",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BF: [
              {
                label: "IFU (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            BI: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KH: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CM: [
              {
                label: "NIU (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CA: [
              {
                label: "BN (Business Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CV: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CF: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TD: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CL: [
              {
                label: "RUT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CN: [
              {
                label: "USCC (Unified Social Credit Code)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CO: [
              {
                label: "NIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KM: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CG: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CR: [
              {
                label: "Cédula Jurídica",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            HR: [
              {
                label: "OIB (Personal Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CU: [
              {
                label: "NIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CY: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CZ: [
              {
                label: "IČO (Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            DK: [
              {
                label: "CVR number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            DJ: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            DM: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            DO: [
              {
                label: "RNC (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TL: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            EC: [
              {
                label: "RUC (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            EG: [
              {
                label: "Tax Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SV: [
              {
                label: "NIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GQ: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ER: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            EE: [
              {
                label: "Registrikood (Registry Code)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ET: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            FJ: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            FI: [
              {
                label: "Business ID / Y-tunnus",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            FR: [
              {
                label: "SIREN / SIRET",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GA: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GM: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GE: [
              {
                label: "Identification Code",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            DE: [
              {
                label: "Handelsregisternummer",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GH: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GR: [
              {
                label: "AFM (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GD: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GT: [
              {
                label: "NIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GN: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GW: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            GY: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            HT: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            HN: [
              {
                label: "RTN (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            HU: [
              {
                label: "Cégjegyzékszám",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IS: [
              {
                label: "Kennitala (ID Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IN: [
              {
                label: "CIN (Corporate Identity Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ID: [
              {
                label: "NPWP (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IR: [
              {
                label: "National ID / Company Registration",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IQ: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IE: [
              {
                label: "CRO Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IL: [
              {
                label: "Company Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            IT: [
              {
                label: "Codice Fiscale / Partita IVA",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CI: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            JM: [
              {
                label: "TRN (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            JP: [
              {
                label: "Corporate Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            JO: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KZ: [
              {
                label: "BIN (Business Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KE: [
              {
                label: "PIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KI: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KW: [
              {
                label: "Commercial Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KG: [
              {
                label: "INN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LA: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LV: [
              {
                label: "Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LB: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LS: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LR: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LY: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LI: [
              {
                label: "UID (Business Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LT: [
              {
                label: "Įmonės kodas (Company Code)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LU: [
              {
                label: "RCS Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MG: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MW: [
              {
                label: "TPIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MY: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MV: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ML: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MT: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MH: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MR: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MU: [
              {
                label: "BRN (Business Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MX: [
              {
                label: "RFC (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            FM: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MD: [
              {
                label: "IDNO (Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MC: [
              {
                label: "RCI Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MN: [
              {
                label: "State Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ME: [
              {
                label: "PIB (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MA: [
              {
                label: "ICE (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MZ: [
              {
                label: "NUIT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MM: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NA: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NR: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NP: [
              {
                label: "PAN (Permanent Account Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NL: [
              {
                label: "KVK Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NZ: [
              {
                label: "NZBN (New Zealand Business Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NI: [
              {
                label: "RUC (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NE: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NG: [
              {
                label: "RC Number (Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KP: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            MK: [
              {
                label: "EMBG (Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            NO: [
              {
                label: "Org number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            OM: [
              {
                label: "Commercial Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PK: [
              {
                label: "NTN (National Tax Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PW: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PS: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PA: [
              {
                label: "RUC (Tax Registration Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PG: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PY: [
              {
                label: "RUC (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PE: [
              {
                label: "RUC (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PH: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PL: [
              {
                label: "NIP / REGON",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            PT: [
              {
                label: "NIPC (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            QA: [
              {
                label: "Commercial Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            RO: [
              {
                label: "CUI (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            RU: [
              {
                label: "INN / OGRN",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            RW: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KN: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LC: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            VC: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            WS: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SM: [
              {
                label: "COE (Economic Operator Code)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ST: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SA: [
              {
                label: "Commercial Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SN: [
              {
                label: "NINEA (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            RS: [
              {
                label: "PIB (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SC: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SL: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SG: [
              {
                label: "UEN (Unique Entity Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SK: [
              {
                label: "IČO (Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SI: [
              {
                label: "Matična številka",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SB: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SO: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ZA: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            KR: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SS: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ES: [
              {
                label: "CIF / NIF",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            LK: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SD: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SR: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SE: [
              {
                label: "Organizationsnummer",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            CH: [
              {
                label: "UID (Business Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            SY: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TW: [
              {
                label: "UBN (Unified Business Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TJ: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TZ: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TH: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TG: [
              {
                label: "NIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TO: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TT: [
              {
                label: "BIR Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TN: [
              {
                label: "Matricule Fiscal",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TR: [
              {
                label: "Vergi Numarası (Tax Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TM: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            TV: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            UG: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            UA: [
              {
                label: "EDRPOU (Identification Code)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            AE: [
              { label: "TRN", size: "full", name: "orgNumber", type: "text" },
            ],
            GB: [
              {
                label: "Company number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            US: [
              {
                label: "EIN / Tax ID",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            UY: [
              {
                label: "RUT (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            UZ: [
              {
                label: "TIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            VU: [
              {
                label: "Business Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            VA: [
              {
                label: "Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            VE: [
              {
                label: "RIF (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            VN: [
              {
                label: "MST (Tax Code)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            YE: [
              {
                label: "Tax Identification Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ZM: [
              {
                label: "TPIN (Tax Identification Number)",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
            ZW: [
              {
                label: "Company Registration Number",
                size: "full",
                name: "orgNumber",
                type: "text",
              },
            ],
          },
        },
        {
          label: "Company name",
          size: "full",
          name: "name",
          type: "text",
          // readonly: true,
          // optional: true,
        },
        {
          label: "Company email",
          size: "full",
          name: "email",
          type: "text",
          // readonly: true,
          // optional: true,
        },
        {
          label: "Company phone number",
          size: "full",
          name: "phoneNumber",
          type: "text",
          // readonly: true,
          // optional: true,
        },
      ],
    },
    {
      subTitle: "Company address:",
      inputs: [
        {
          label: "Address 1",
          size: "half",
          name: "address1",
          type: "text",
        },
        {
          label: "Address 2 (optional)",
          size: "half",
          name: "address2",
          type: "text",
          optional: true,
        },
        {
          label: "City",
          size: "half",
          name: "city",
          type: "text",
        },
        {
          label: "Zip code",
          size: "half",
          name: "zipCode",
          type: "text",
        },
      ],
    },
  ],
  [
    {
      subTitle: "Admin information:",
      inputs: [
        {
          label: "Full name",
          size: "half",
          name: "fullname",
          type: "text",
        },
        {
          label: "Email",
          size: "half",
          name: "adminEmail",
          type: "text",
        },
        {
          label: "Job description",
          size: "half",
          name: "jobDesc",
        },
        {
          label: "Department",
          size: "half",
          name: "department",
        },
        {
          label: "Password",
          size: "half",
          name: "password",
          type: "password",
        },
        {
          label: "Confirm password",
          size: "half",
          name: "confirmPassword",
          type: "password",
        },
      ],
    },
  ],
];
