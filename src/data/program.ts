export type ProgramTalkSlot = {
  name: string;
  time_start: string;
  time_end: string;
};

export type ProgramRoom = {
  name: string;
  talks: ProgramTalkSlot[];
};

export type ProgramDay = {
  name?: string;
  abbr?: string;
  date: string;
  rooms: ProgramRoom[];
};

export type ProgramConfig = {
  title: string;
  time_steps: number | "start";
  show_alltimes: boolean;
  show_first_hour: boolean;
  hide_legend: boolean;
  days: ProgramDay[];
};

export const program: ProgramConfig = {
  title: "MiDNAno Workshop Program",
  time_steps: "start",
  show_alltimes: true,
  show_first_hour: true,
  hide_legend: false,
  days: [
    {
      name: "Monday",
      abbr: "Mon",
      date: "2026-07-27",
      rooms: [
        {
          name: "E100",
          talks: [
            { name: "Breakfast", time_start: "10:30", time_end: "11:00" },
            { name: "Morning Session 1 (moderator Castro)", time_start: "11:00", time_end: "12:00" },
            { name: "Carlos Castro (Welcome)", time_start: "11:00", time_end: "11:20" },
            {
              name: "Ayman Hussein (Bundschuh Lab)",
              time_start: "11:20",
              time_end: "11:40"
            },
            {
              name: "Kehao Huang (Castro Lab) - A Rack and Pinion-Inspired DNA-Based Roll-bot",
              time_start: "11:40",
              time_end: "12:00"
            },
            { name: "Lunch and discussion (pizza in E100)", time_start: "12:00", time_end: "13:00" },
            { name: "Afternoon Session 1 (moderator Schmidt)", time_start: "13:00", time_end: "14:20" },
            { name: "Soumya Chandrasekhar (Schmidt Lab)", time_start: "13:00", time_end: "13:20" },
            { name: "Seongmin Seo (Choi Lab)", time_start: "13:20", time_end: "13:40" },
            {
              name: "Praneetha Sundar Prakash (Taylor/Schmidt Lab)",
              time_start: "13:40",
              time_end: "14:00"
            },
            { name: "Nick Vantangoli (Castro Lab)", time_start: "14:00", time_end: "14:20" },
            { name: "Break", time_start: "14:20", time_end: "14:40" },
            { name: "Afternoon Session 2 (moderator Arya)", time_start: "14:40", time_end: "16:00" },
            { name: "Daniel Duke (Arya Lab)", time_start: "14:40", time_end: "15:00" },
            { name: "Kalven Bonin (Poirier Lab)", time_start: "15:00", time_end: "15:20" },
            { name: "Xindi Sun (Mao Lab)", time_start: "15:20", time_end: "15:40" },
            {
              name: "Wolfgang Pfeifer (Sotomayor Lab) - Probing Mechanosensitive Biomolecules",
              time_start: "15:40",
              time_end: "16:00"
            },
            { name: "Break (updated)", time_start: "16:00", time_end: "16:25" },
            { name: "Afternoon Session 3 (moderator Mathur)", time_start: "16:25", time_end: "18:05" },
            {
              name: "Kayla Neyra (Mathur Lab) - Rapid release of single-stranded DNA for assembly of custom DNA origami nanostructures",
              time_start: "16:25",
              time_end: "16:45"
            },
            { name: "Shubhankar Kundu (Liu Lab)", time_start: "16:45", time_end: "17:05" },
            { name: "Sarvinaz Hajiyeva (Schmidt Lab)", time_start: "17:05", time_end: "17:25" },
            { name: "Nanditha Gayathri Srinivasan (Winter Lab)", time_start: "17:25", time_end: "17:45" },
            { name: "Discussion and wrap up", time_start: "17:45", time_end: "18:05" },
            {
              name: "Dinner and hangout at Landgrant Brewing Co. - https://maps.app.goo.gl/TXbUTUXSJxYXkhDS6 - Large open patio with a few food trucks.",
              time_start: "19:00",
              time_end: "21:00"
            }
          ]
        }
      ]
    },
    {
      name: "Tuesday",
      abbr: "Tue",
      date: "2026-07-28",
      rooms: [
        {
          name: "E100",
          talks: [
            { name: "Breakfast", time_start: "08:30", time_end: "09:00" },
            { name: "Morning Session 1 (moderator Taylor)", time_start: "09:00", time_end: "10:20" },
            {
              name: "Lainie Beauchemin (Taylor Lab) - Engineering Programmable, Enzyme-resistant Condensates with DNA and γPNA",
              time_start: "09:00",
              time_end: "09:20"
            },
            { name: "Emma Meyer (Schmidt Lab)", time_start: "09:20", time_end: "09:40" },
            { name: "Yin Wei (Castro Lab)", time_start: "09:40", time_end: "10:00" },
            {
              name: "Anusha (Mao Lab) - Alphafold 3 guided design of DNA motifs to assemble into a triangle",
              time_start: "10:00",
              time_end: "10:20"
            },
            { name: "Break", time_start: "10:20", time_end: "10:40" },
            { name: "Morning Session 2 (moderator Pfeifer)", time_start: "10:40", time_end: "12:00" },
            {
              name: "AJ Vetturini (Taylor Lab) - Automated design of stiffness-tunable DNA origami hollowframes for self-assembling metamaterials",
              time_start: "10:40",
              time_end: "11:00"
            },
            { name: "Zachary Zhao, Max Ma (Castro Lab)", time_start: "11:00", time_end: "11:20" },
            { name: "Rokas Dargis (Arya Lab)", time_start: "11:20", time_end: "11:40" },
            { name: "Teng Teng (Castro Lab)", time_start: "11:40", time_end: "12:00" },
            {
              name: "Lunch - walk to High Street, grab food, can bring back to Scott Lab",
              time_start: "12:00",
              time_end: "13:20"
            },
            { name: "Afternoon Session 1 (moderator Poirier)", time_start: "13:20", time_end: "14:40" },
            { name: "Anirudh Madhvacharyula (Choi Lab)", time_start: "13:20", time_end: "13:40" },
            { name: "Heather Everson (Mathur Lab)", time_start: "13:40", time_end: "14:00" },
            { name: "Naseem Siraj (Mao Lab)", time_start: "14:00", time_end: "14:20" },
            { name: "Manisha (Schmidt Lab)", time_start: "14:20", time_end: "14:40" },
            { name: "Break", time_start: "14:30", time_end: "15:00" },
            { name: "Invited speaker - Prof. Alex Marras, UT Austin", time_start: "15:00", time_end: "15:40" },
            { name: "Break", time_start: "15:40", time_end: "16:00" },
            { name: "Open discussion - future plans for miDNAno", time_start: "16:00", time_end: "17:00" },
            { name: "End miDNAno workshop", time_start: "17:00", time_end: "17:05" },
            {
              name: "Optional outing to Columbus Clippers game - tickets: https://www.ticketmaster.com/event/05006374AB7F9913?tfl= - stadium: https://maps.app.goo.gl/aAtR2aaqVuzFuGub6 - recommended Lawn tickets, game starts at 7:05 pm",
              time_start: "19:00",
              time_end: "21:00"
            }
          ]
        }
      ]
    }
  ]
};
