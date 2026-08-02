const MOVIES = {
  telugu: [
    {
      id: 1,
      title: "Baahubali: The Beginning",
      year: 2015,
      rating: "8.0",
      image: "https://image.tmdb.org/t/p/w500/mCH7fOQfTpS9ggGjkjFrGwmvJsX.jpg",
      description: "Shivudu discovers his royal heritage."
    },
    {
      id: 2,
      title: "RRR",
      year: 2022,
      rating: "7.8",
      image: "https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg",
      description: "Two revolutionaries fight British rule."
    },
    {
      id: 3,
      title: "Pushpa: The Rise",
      year: 2021,
      rating: "7.6",
      image: "https://image.tmdb.org/t/p/w500/rugyJdeoJm7cSJL1q4jBpTNbxyU.jpg",
      description: "Rise of a red sandalwood smuggler."
    },
    {
      id: 4,
      title: "Salaar",
      year: 2023,
      rating: "6.8",
      image: "https://image.tmdb.org/t/p/w500/3G1Q5xF40HkUBJXxt2DQgQzKTp5.jpg",
      description: "A powerful friendship turns into rivalry."
    },
    {
      id: 5,
      title: "Kalki 2898 AD",
      year: 2024,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/iM4jPu9gCAHo1OPSPo8qRXz62jK.jpg",
      description: "A futuristic epic inspired by mythology."
    },
    {
      id: 6,
      title: "Eega",
      year: 2012,
      rating: "7.7",
      image: "https://image.tmdb.org/t/p/w500/apnNCmBEfxHxs7FsZNKcK7YBQDv.jpg",
      description: "A murdered man reincarnates as a fly."
    },
    {
      id: 7,
      title: "Magadheera",
      year: 2009,
      rating: "7.7",
      image: "https://image.tmdb.org/t/p/w500/4IEAkZYp0dz8xAj6hnPLJoOa6y2.jpg",
      description: "A warrior reborn to complete his destiny."
    },
    {
      id: 8,
      title: "Ala Vaikunthapurramuloo",
      year: 2020,
      rating: "7.3",
      image: "https://image.tmdb.org/t/p/w500/3dMU9qDHbJJAGiGRXuH7pAsFLi0.jpg",
      description: "A man discovers his true family."
    },
    {
      id: 9,
      title: "Arjun Reddy",
      year: 2017,
      rating: "8.0",
      image: "https://image.tmdb.org/t/p/w500/vIGc2YoRnBZoVJBVMJlJMvFmFrV.jpg",
      description: "A brilliant surgeon battles heartbreak."
    },
    {
      id: 10,
      title: "Jersey",
      year: 2019,
      rating: "8.5",
      image: "https://image.tmdb.org/t/p/w500/qIXpDkVmDhDJPOXFjXXvWE3TJLB.jpg",
      description: "A failed cricketer returns for his son."
    },
    {
      id: 11,
      title: "Rangasthalam",
      year: 2018,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/fI7gKWfPOWOWkJLuFsNVPRzDlbV.jpg",
      description: "Village politics and revenge."
    },
    {
      id: 12,
      title: "Pokiri",
      year: 2006,
      rating: "8.0",
      image: "https://image.tmdb.org/t/p/w500/3aQHDHQWcKq4CGE2HpjJQOCR1UT.jpg",
      description: "An undercover cop infiltrates the mafia."
    },
    {
      id: 13,
      title: "Athadu",
      year: 2005,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/5Bde5jCKMB4j2SBmJxBHDWGjbpk.jpg",
      description: "A hitman assumes a new identity."
    },
    {
      id: 14,
      title: "Businessman",
      year: 2012,
      rating: "7.1",
      image: "https://image.tmdb.org/t/p/w500/7LIB8EiCQ2wqvbSnT5dHFGQ9GrS.jpg",
      description: "A ruthless man's rise in Mumbai."
    },
    {
      id: 15,
      title: "Srimanthudu",
      year: 2015,
      rating: "7.5",
      image: "https://image.tmdb.org/t/p/w500/cGBIRpvJUKXEGxHpJzKUWr4BSXM.jpg",
      description: "A millionaire adopts a village."
    },
    {
      id: 16,
      title: "Bharat Ane Nenu",
      year: 2018,
      rating: "7.6",
      image: "https://image.tmdb.org/t/p/w500/l4tpn1uOWLqBl9P8oqj5hLuZe3D.jpg",
      description: "A young CM reforms the state."
    },
    {
      id: 17,
      title: "Khaleja",
      year: 2010,
      rating: "7.6",
      image: "https://image.tmdb.org/t/p/w500/qH5gWEv8ixYdYRTF7FwPOY9fCfK.jpg",
      description: "A taxi driver becomes a savior."
    },
    {
      id: 18,
      title: "Temper",
      year: 2015,
      rating: "7.4",
      image: "https://image.tmdb.org/t/p/w500/hMGBHr9GPkLAMzV0qmPbMu7rXkN.jpg",
      description: "A corrupt cop seeks redemption."
    },
    {
      id: 19,
      title: "Sye",
      year: 2004,
      rating: "7.9",
      image: "https://image.tmdb.org/t/p/w500/2f6xReL7Y8j5cGAq3DkqBrj0bBL.jpg",
      description: "College students unite through rugby."
    },
    {
      id: 20,
      title: "Leader",
      year: 2010,
      rating: "8.0",
      image: "https://image.tmdb.org/t/p/w500/8v5kJ2eFBkzHSqXsO9vKHlPcqnG.jpg",
      description: "A politician fights corruption."
    }
  ],

  hindi: [
    {
      id: 21,
      title: "3 Idiots",
      year: 2009,
      rating: "8.4",
      image: "https://image.tmdb.org/t/p/w500/66A9MqXrmJ29nfHHfilSk0g1oGx.jpg",
      description: "Three students challenge the education system."
    },
    {
      id: 22,
      title: "Dangal",
      year: 2016,
      rating: "8.3",
      image: "https://image.tmdb.org/t/p/w500/jkGSzUPPBtVGsMqKpFhOKkPxMWo.jpg",
      description: "A wrestler trains his daughters."
    },
    {
      id: 23,
      title: "Pathaan",
      year: 2023,
      rating: "6.9",
      image: "https://image.tmdb.org/t/p/w500/7hfGHPU8M0T2RK2G7IQXJ9KNcrl.jpg",
      description: "A spy returns for a mission."
    },
    {
      id: 24,
      title: "PK",
      year: 2014,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/8L0iGMEeKNXJhEIl2ZIFZ7vWV3u.jpg",
      description: "An alien questions religion."
    },
    {
      id: 25,
      title: "Lagaan",
      year: 2001,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/lJPDaRXnXMiC73YJLkT78WyW5sv.jpg",
      description: "Villagers challenge British officers."
    },
    {
      id: 26,
      title: "Sholay",
      year: 1975,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/sDBsGLfMQ1LkTHHMf0HzGC1L4QB.jpg",
      description: "Two criminals fight a bandit."
    },
    {
      id: 27,
      title: "Swades",
      year: 2004,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/dGXfU5L0kPDVMI7rFnpEfTbqbzQ.jpg",
      description: "An NRI returns to India."
    },
    {
      id: 28,
      title: "Chak De India",
      year: 2007,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/qFOz2nRMiF2YMJx4n8LFhRdGrKB.jpg",
      description: "Women's hockey team triumphs."
    },
    {
      id: 29,
      title: "Bajrangi Bhaijaan",
      year: 2015,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/yxFbLIYQYYYGhNkJHCXJpzGfpHT.jpg",
      description: "A man helps a lost girl."
    },
    {
      id: 30,
      title: "Zindagi Na Milegi Dobara",
      year: 2011,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/gtMBXNbQfyJKaPXSbVD1fFiGhk3.jpg",
      description: "Friends embark on a road trip."
    },
    {
      id: 31,
      title: "Andhadhun",
      year: 2018,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/1qKFgWkdYqGiKlr6wXB6eVwT7bO.jpg",
      description: "A blind pianist gets involved in crime."
    },
    {
      id: 32,
      title: "Drishyam",
      year: 2015,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/t5FKPSzCnWWLbPe7WEgCHEPg0P4.jpg",
      description: "A father protects his family."
    },
    {
      id: 33,
      title: "War",
      year: 2019,
      rating: "6.5",
      image: "https://image.tmdb.org/t/p/w500/h0ZdJCHPnCGgYRGlYBXjzGYyBHa.jpg",
      description: "A soldier hunts his mentor."
    },
    {
      id: 34,
      title: "Jawan",
      year: 2023,
      rating: "7.0",
      image: "https://image.tmdb.org/t/p/w500/lGXkWkNHZFTEi50rkuXt1mNdpCL.jpg",
      description: "A vigilante fights corruption."
    },
    {
      id: 35,
      title: "Animal",
      year: 2023,
      rating: "6.8",
      image: "https://image.tmdb.org/t/p/w500/oINSaKqpOB87V0eSBMMLvdqfN5I.jpg",
      description: "A son's obsession with his father."
    },
    {
      id: 36,
      title: "Gadar",
      year: 2001,
      rating: "7.3",
      image: "https://image.tmdb.org/t/p/w500/dCF8BRYHHxcB0zqVQlAXJJ6YmNW.jpg",
      description: "Love during Partition."
    },
    {
      id: 37,
      title: "Queen",
      year: 2014,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/vT6RLLZxYb6FCWL3OKkofn3rVsp.jpg",
      description: "A woman discovers herself."
    },
    {
      id: 38,
      title: "Rockstar",
      year: 2011,
      rating: "7.7",
      image: "https://image.tmdb.org/t/p/w500/9t9IrCiMSbUKoXJJgkKw0JhEbCI.jpg",
      description: "A musician's rise and heartbreak."
    },
    {
      id: 39,
      title: "Barfi!",
      year: 2012,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/wSmCiOnKHBv3aJFxEVyXObYKwuS.jpg",
      description: "A heartwarming love story."
    },
    {
      id: 40,
      title: "Kabir Singh",
      year: 2019,
      rating: "7.0",
      image: "https://image.tmdb.org/t/p/w500/3kfSiGmBpM1MBMVsB7BkCFSmGNu.jpg",
      description: "A surgeon spirals after heartbreak."
    }
  ],

  hollywood: [
    {
      id: 41,
      title: "The Dark Knight",
      year: 2008,
      rating: "9.0",
      image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      description: "Batman faces the Joker in Gotham."
    },
    {
      id: 42,
      title: "Inception",
      year: 2010,
      rating: "8.8",
      image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
      description: "A thief enters people's dreams to steal ideas."
    },
    {
      id: 43,
      title: "Interstellar",
      year: 2014,
      rating: "8.7",
      image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      description: "Astronauts travel through a wormhole to save humanity."
    },
    {
      id: 44,
      title: "Avengers: Endgame",
      year: 2019,
      rating: "8.4",
      image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      description: "The Avengers assemble for a final battle."
    },
    {
      id: 45,
      title: "The Shawshank Redemption",
      year: 1994,
      rating: "9.3",
      image: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
      description: "A banker forms a friendship while serving a life sentence."
    },
    {
      id: 46,
      title: "The Godfather",
      year: 1972,
      rating: "9.2",
      image: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLeLWhHeISPs.jpg",
      description: "The story of the powerful Corleone crime family."
    },
    {
      id: 47,
      title: "Titanic",
      year: 1997,
      rating: "7.9",
      image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      description: "A romance unfolds aboard the doomed Titanic."
    },
    {
      id: 48,
      title: "Avatar",
      year: 2009,
      rating: "7.9",
      image: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
      description: "A marine becomes part of an alien world."
    },
    {
      id: 49,
      title: "Gladiator",
      year: 2000,
      rating: "8.5",
      image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
      description: "A Roman general seeks revenge against a corrupt emperor."
    },
    {
      id: 50,
      title: "Joker",
      year: 2019,
      rating: "8.4",
      image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      description: "The origin story of Gotham's most infamous villain."
    }
  ],

  webseries: [
    {
      id: 51,
      title: "Stranger Things",
      year: 2016,
      rating: "8.7",
      image: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDh.jpg",
      description: "Kids uncover supernatural mysteries in their town."
    },
    {
      id: 52,
      title: "Money Heist",
      year: 2017,
      rating: "8.2",
      image: "https://image.tmdb.org/t/p/w500/reEMJA1OwiGVPGCGzFoNsH1pQYv.jpg",
      description: "A mastermind leads thieves in ambitious heists."
    },
    {
      id: 53,
      title: "Game of Thrones",
      year: 2011,
      rating: "9.2",
      image: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
      description: "Noble families battle for control of the Iron Throne."
    },
    {
      id: 54,
      title: "Breaking Bad",
      year: 2008,
      rating: "9.5",
      image: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
      description: "A chemistry teacher turns into a drug kingpin."
    },
    {
      id: 55,
      title: "The Witcher",
      year: 2019,
      rating: "8.0",
      image: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
      description: "A monster hunter navigates a dangerous fantasy world."
    },
    {
      id: 56,
      title: "Wednesday",
      year: 2022,
      rating: "8.1",
      image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
      description: "Wednesday Addams investigates mysteries at Nevermore Academy."
    },
    {
      id: 57,
      title: "Squid Game",
      year: 2021,
      rating: "8.0",
      image: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93X2pe7ocjXzqh.jpg",
      description: "Contestants risk their lives in deadly games for money."
    },
    {
      id: 58,
      title: "The Boys",
      year: 2019,
      rating: "8.7",
      image: "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg",
      description: "A group fights corrupt superheroes abusing their powers."
    },
    {
      id: 59,
      title: "Dark",
      year: 2017,
      rating: "8.7",
      image: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
      description: "A time-travel mystery spanning multiple generations."
    },
    {
      id: 60,
      title: "Mirzapur",
      year: 2018,
      rating: "8.4",
      image: "https://image.tmdb.org/t/p/w500/o7uk5ChRt3qusg8Bar8Az46Bm0n.jpg",
      description: "Crime, politics, and power struggles in Mirzapur."
    }
  ]
};

export default MOVIES;