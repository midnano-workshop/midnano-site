export type ParticipatingLab = {
  name: string;
  university: string;
  location: string;
  stateCode: string;
  latitude: number;
  longitude: number;
  isHost?: boolean;
  representedBy?: string[];
};

export const participatingLabs: ParticipatingLab[] = [
  {
    name: "Castro Lab",
    university: "The Ohio State University",
    location: "Columbus, Ohio",
    stateCode: "OH",
    latitude: 40.0029,
    longitude: -83.0147,
    isHost: true,
    representedBy: ["Kehao Huang", "Nick Vantangoli", "Yin Wei", "Zachary Zhao", "Max Ma", "Teng Teng"]
  },
    {
    name: "Goncalves-Schmidt Lab",
    university: "Kent State University",
    location: "Kent, Ohio",
    stateCode: "OH",
    latitude: 41.1460,
    longitude: -81.3439,
    representedBy: []
  },
    {
    name: "Sensale Lab",
    university: "Indiana University",
    location: "Indianapolis, Indiana",
    stateCode: "IN",
    latitude: 39.7739,
    longitude: -86.1762,
    representedBy: []
  },
  {
    name: "Bundschuh Lab",
    university: "The Ohio State University",
    location: "Columbus, Ohio",
    stateCode: "OH",
    latitude: 40.0029,
    longitude: -83.0147,
    isHost: true,
    representedBy: ["Ayman Hussein"]
  },
  {
    name: "Schmidt Lab",
    university: "Kent State University",
    location: "Kent, Ohio",
    stateCode: "OH",
    latitude: 41.1460,
    longitude: -81.3439,
    representedBy: ["Soumya Chandrasekhar", "Emma Meyer", "Manisha", "Sarvinaz Hajiyeva", "Praneetha Sundar Prakash"]
  },
  {
    name: "Choi Lab",
    university: "Purdue University",
    location: "West Lafayette, Indiana",
    stateCode: "IN",
    latitude: 40.4237,
    longitude: -86.9212,
    representedBy: ["Seongmin Seo", "Anirudh Madhvacharyula"]
  },
  {
    name: "Mao Lab",
    university: "Purdue University",
    location: "West Lafayette, Indiana",
    stateCode: "IN",
    latitude: 40.4237,
    longitude: -86.9212,
    representedBy: ["Xindi Sun", "Anusha", "Naseem Siraj"]
  },
  {
    name: "Arya Lab",
    university: "Duke University",
    location: "Durham, North Carolina",
    stateCode: "NC",
    latitude: 36.0014,
    longitude: -78.9382,
    representedBy: ["Daniel Duke", "Rokas Dargis"]
  },
  {
    name: "Taylor Lab",
    university: "Carnegie Mellon University",
    location: "Pittsburgh, Pennsylvania",
    stateCode: "PA",
    latitude: 40.24, 
    longitude: -79.75,
    representedBy: ["Lainie Beauchemin", "AJ Vetturini", "Praneetha Sundar Prakash"]
  },
  {
    name: "Poirier Lab",
    university: "The Ohio State University",
    location: "Columbus, Ohio",
    stateCode: "OH",
    latitude: 40.0029,
    longitude: -83.0147,
    isHost: true,
    representedBy: ["Kalven Bonin"]
  },
  {
    name: "Sotomayor Lab",
    university: "The University of Chicago",
    location: "Chicago, Illinois",
    stateCode: "IL",
    latitude: 41.7897,
    longitude: -87.5997,
    representedBy: ["Wolfgang Pfeifer"]
  },
  {
    name: "Mathur Lab",
    university: "Case Western Reserve University",
    location: "Cleveland, Ohio",
    stateCode: "OH",
    latitude: 41.5048,
    longitude: -81.6083,
    representedBy: ["Kayla Neyra", "Heather Everson"]
  },
  {
    name: "Liu Lab",
    university: "University of Pittsburgh",
    location: "Pittsburgh, Pennsylvania",
    stateCode: "PA",
    latitude: 40.4442,
    longitude: -79.9532,
    representedBy: ["Shubhankar Kundu"]
  },
  {
    name: "Winter Lab",
    university: "The Ohio State University",
    location: "Columbus, Ohio",
    stateCode: "OH",
    latitude: 40.0029,
    longitude: -83.0147,
    isHost: true,
    representedBy: ["Nanditha Gayathri Srinivasan"]
  },
  {
    name: "Marras Lab",
    university: "The University of Texas at Austin",
    location: "Austin, Texas",
    stateCode: "TX",
    latitude: 30.2849,
    longitude: -97.7341
  }
];
