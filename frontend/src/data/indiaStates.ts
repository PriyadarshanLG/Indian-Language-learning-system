/**
 * India States Data
 * Contains information about Indian states for the interactive map
 */

export interface StateInfo {
  name: string;
  capital: string;
  population: string;
  languages: string[];
  literacyRate: string;
  area: string;
}

export const indiaStatesData: Record<string, StateInfo> = {
  'Andhra Pradesh': {
    name: 'Andhra Pradesh',
    capital: 'Amaravati',
    population: '49.4 million',
    languages: ['Telugu', 'Urdu', 'Hindi'],
    literacyRate: '67.7%',
    area: '160,205 km²'
  },
  'Arunachal Pradesh': {
    name: 'Arunachal Pradesh',
    capital: 'Itanagar',
    population: '1.4 million',
    languages: ['English', 'Hindi'],
    literacyRate: '66.9%',
    area: '83,743 km²'
  },
  'Assam': {
    name: 'Assam',
    capital: 'Dispur',
    population: '31.2 million',
    languages: ['Assamese', 'Bengali', 'Hindi'],
    literacyRate: '73.2%',
    area: '78,438 km²'
  },
  'Bihar': {
    name: 'Bihar',
    capital: 'Patna',
    population: '104.1 million',
    languages: ['Hindi', 'Urdu', 'Maithili'],
    literacyRate: '63.8%',
    area: '94,163 km²'
  },
  'Chhattisgarh': {
    name: 'Chhattisgarh',
    capital: 'Raipur',
    population: '25.5 million',
    languages: ['Hindi', 'Chhattisgarhi'],
    literacyRate: '71.0%',
    area: '135,192 km²'
  },
  'Goa': {
    name: 'Goa',
    capital: 'Panaji',
    population: '1.5 million',
    languages: ['Konkani', 'Marathi', 'Hindi'],
    literacyRate: '87.4%',
    area: '3,702 km²'
  },
  'Gujarat': {
    name: 'Gujarat',
    capital: 'Gandhinagar',
    population: '60.4 million',
    languages: ['Gujarati', 'Hindi'],
    literacyRate: '79.3%',
    area: '196,244 km²'
  },
  'Haryana': {
    name: 'Haryana',
    capital: 'Chandigarh',
    population: '25.4 million',
    languages: ['Hindi', 'Punjabi'],
    literacyRate: '76.6%',
    area: '44,212 km²'
  },
  'Himachal Pradesh': {
    name: 'Himachal Pradesh',
    capital: 'Shimla',
    population: '6.9 million',
    languages: ['Hindi', 'Pahari'],
    literacyRate: '83.8%',
    area: '55,673 km²'
  },
  'Jharkhand': {
    name: 'Jharkhand',
    capital: 'Ranchi',
    population: '33.0 million',
    languages: ['Hindi', 'Santali', 'Bengali'],
    literacyRate: '67.6%',
    area: '79,716 km²'
  },
  'Karnataka': {
    name: 'Karnataka',
    capital: 'Bengaluru',
    population: '61.1 million',
    languages: ['Kannada', 'Urdu', 'Telugu'],
    literacyRate: '75.6%',
    area: '191,791 km²'
  },
  'Kerala': {
    name: 'Kerala',
    capital: 'Thiruvananthapuram',
    population: '33.4 million',
    languages: ['Malayalam', 'English'],
    literacyRate: '93.9%',
    area: '38,852 km²'
  },
  'Madhya Pradesh': {
    name: 'Madhya Pradesh',
    capital: 'Bhopal',
    population: '72.6 million',
    languages: ['Hindi'],
    literacyRate: '70.6%',
    area: '308,245 km²'
  },
  'Maharashtra': {
    name: 'Maharashtra',
    capital: 'Mumbai',
    population: '112.4 million',
    languages: ['Marathi', 'Hindi', 'English'],
    literacyRate: '82.9%',
    area: '307,713 km²'
  },
  'Manipur': {
    name: 'Manipur',
    capital: 'Imphal',
    population: '2.9 million',
    languages: ['Meitei', 'English'],
    literacyRate: '79.8%',
    area: '22,327 km²'
  },
  'Meghalaya': {
    name: 'Meghalaya',
    capital: 'Shillong',
    population: '3.0 million',
    languages: ['English', 'Khasi', 'Garo'],
    literacyRate: '75.5%',
    area: '22,429 km²'
  },
  'Mizoram': {
    name: 'Mizoram',
    capital: 'Aizawl',
    population: '1.1 million',
    languages: ['Mizo', 'English'],
    literacyRate: '91.6%',
    area: '21,081 km²'
  },
  'Nagaland': {
    name: 'Nagaland',
    capital: 'Kohima',
    population: '2.0 million',
    languages: ['English', 'Nagamese'],
    literacyRate: '80.1%',
    area: '16,579 km²'
  },
  'Odisha': {
    name: 'Odisha',
    capital: 'Bhubaneswar',
    population: '42.0 million',
    languages: ['Odia'],
    literacyRate: '73.5%',
    area: '155,707 km²'
  },
  'Punjab': {
    name: 'Punjab',
    capital: 'Chandigarh',
    population: '27.7 million',
    languages: ['Punjabi', 'Hindi'],
    literacyRate: '76.7%',
    area: '50,362 km²'
  },
  'Rajasthan': {
    name: 'Rajasthan',
    capital: 'Jaipur',
    population: '68.5 million',
    languages: ['Hindi', 'Rajasthani'],
    literacyRate: '67.1%',
    area: '342,239 km²'
  },
  'Sikkim': {
    name: 'Sikkim',
    capital: 'Gangtok',
    population: '0.6 million',
    languages: ['Nepali', 'English'],
    literacyRate: '82.2%',
    area: '7,096 km²'
  },
  'Tamil Nadu': {
    name: 'Tamil Nadu',
    capital: 'Chennai',
    population: '72.1 million',
    languages: ['Tamil', 'English'],
    literacyRate: '80.3%',
    area: '130,060 km²'
  },
  'Telangana': {
    name: 'Telangana',
    capital: 'Hyderabad',
    population: '35.2 million',
    languages: ['Telugu', 'Urdu', 'Hindi'],
    literacyRate: '66.5%',
    area: '112,077 km²'
  },
  'Tripura': {
    name: 'Tripura',
    capital: 'Agartala',
    population: '3.7 million',
    languages: ['Bengali', 'Kokborok', 'English'],
    literacyRate: '87.8%',
    area: '10,486 km²'
  },
  'Uttar Pradesh': {
    name: 'Uttar Pradesh',
    capital: 'Lucknow',
    population: '199.8 million',
    languages: ['Hindi', 'Urdu'],
    literacyRate: '69.7%',
    area: '240,928 km²'
  },
  'Uttarakhand': {
    name: 'Uttarakhand',
    capital: 'Dehradun',
    population: '10.1 million',
    languages: ['Hindi'],
    literacyRate: '79.6%',
    area: '53,483 km²'
  },
  'West Bengal': {
    name: 'West Bengal',
    capital: 'Kolkata',
    population: '91.3 million',
    languages: ['Bengali', 'Hindi', 'Urdu'],
    literacyRate: '77.1%',
    area: '88,752 km²'
  },
  // Union Territories
  'Delhi': {
    name: 'Delhi',
    capital: 'New Delhi',
    population: '16.8 million',
    languages: ['Hindi', 'Punjabi', 'Urdu', 'English'],
    literacyRate: '86.3%',
    area: '1,484 km²'
  },
  'Jammu and Kashmir': {
    name: 'Jammu and Kashmir',
    capital: 'Srinagar (Summer), Jammu (Winter)',
    population: '12.5 million',
    languages: ['Urdu', 'Kashmiri', 'Dogri', 'Hindi'],
    literacyRate: '68.7%',
    area: '42,241 km²'
  },
  'Ladakh': {
    name: 'Ladakh',
    capital: 'Leh',
    population: '0.3 million',
    languages: ['Ladakhi', 'Hindi', 'Urdu'],
    literacyRate: '77.7%',
    area: '59,146 km²'
  },
  'Puducherry': {
    name: 'Puducherry',
    capital: 'Puducherry',
    population: '1.2 million',
    languages: ['Tamil', 'Telugu', 'Malayalam', 'French'],
    literacyRate: '86.6%',
    area: '479 km²'
  }
};






