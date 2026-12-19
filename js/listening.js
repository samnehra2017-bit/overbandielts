/* OverbandIELTS — listening samples, structured like IELTS's 4 parts.
   Each part has a short dialogue (or monologue), speakers, a per-part
   description, and 4 comprehension questions. The TTS player in app.js
   speaks each line of the dialogue, switching voice by speaker where the
   browser has multiple voices available. */
window.OB_LISTENING = [
  {
    id: 'part1',
    partNum: 1,
    partName: 'Social conversation',
    desc: 'A tenant calls a letting agent about a one-bedroom flat.',
    speakers: ['Agent', 'Renter'],
    dialogue: [
      { speaker: 'Agent',  text: 'Good afternoon, Berkshire Lettings, Michael speaking.' },
      { speaker: 'Renter', text: 'Hi, I\u2019m calling about the flat on Beechwood Road. The one-bedroom.' },
      { speaker: 'Agent',  text: 'Yes, it\u2019s still available. Would you like to know the details?' },
      { speaker: 'Renter', text: 'Please. How much is the monthly rent?' },
      { speaker: 'Agent',  text: 'It\u2019s eight hundred and fifty pounds a month, and that includes water and gas, but not electricity or internet.' },
      { speaker: 'Renter', text: 'And the deposit?' },
      { speaker: 'Agent',  text: 'We ask for six weeks\u2019 rent as a deposit, so that comes to about one thousand, one hundred and seventy-five pounds.' },
      { speaker: 'Renter', text: 'Is there any parking?' },
      { speaker: 'Agent',  text: 'There\u2019s one allocated parking space. Visitor parking is on the street with a permit.' },
      { speaker: 'Renter', text: 'When could I move in?' },
      { speaker: 'Agent',  text: 'The current tenant moves out on the fifteenth of January, so we\u2019d be looking at the eighteenth at the earliest.' },
      { speaker: 'Renter', text: 'Is there a minimum contract length?' },
      { speaker: 'Agent',  text: 'Twelve months, with a six-month break clause.' },
      { speaker: 'Renter', text: 'Could I come by on Saturday to view it?' },
      { speaker: 'Agent',  text: 'Of course. I have ten in the morning or three in the afternoon free. Which works better for you?' },
      { speaker: 'Renter', text: 'Three in the afternoon, please.' },
      { speaker: 'Agent',  text: 'Perfect. I\u2019ll send the address and my number by text.' }
    ],
    questions: [
      { q: 'What is the monthly rent?',
        options: ['\u00a3800', '\u00a3850', '\u00a3900', '\u00a31,175'], answer: 1 },
      { q: 'The deposit is equivalent to:',
        options: ['four weeks\u2019 rent', 'five weeks\u2019 rent', 'six weeks\u2019 rent', 'one month\u2019s rent'], answer: 2 },
      { q: 'When can the renter move in at the earliest?',
        options: ['15 January', '18 January', '1 February', '6 January'], answer: 1 },
      { q: 'When is the viewing scheduled?',
        options: ['Saturday, 10am', 'Saturday, 3pm', 'Sunday, 10am', 'Monday, 3pm'], answer: 1 }
    ]
  },
  {
    id: 'part2',
    partNum: 2,
    partName: 'Social monologue',
    desc: 'A market coordinator welcomes visitors to a weekend farmers\u2019 market.',
    speakers: ['Coordinator'],
    dialogue: [
      { speaker: 'Coordinator', text: 'Welcome everyone, and thank you for stopping by. I\u2019m Daniel, the market coordinator, and I\u2019ll just run through today\u2019s layout.' },
      { speaker: 'Coordinator', text: 'The market runs from eight in the morning until two in the afternoon. We have thirty-two stalls this week, up from twenty-eight last Saturday.' },
      { speaker: 'Coordinator', text: 'On your left, as you come in through the main entrance, you\u2019ll find the fresh produce section. Apples, pears and winter squashes are at their best this month, straight from the Kent farms.' },
      { speaker: 'Coordinator', text: 'Directly behind the produce stalls is the bakery row. Sweet pastries are at stall seven, and sourdough bread is at stall nine. The bread from Wild Grain is incredibly popular, so we recommend getting there before ten.' },
      { speaker: 'Coordinator', text: 'On the right side, we have the cheese and dairy traders, followed by the prepared foods \u2014 hot soups, curries and sandwiches. Perfect for a quick lunch.' },
      { speaker: 'Coordinator', text: 'Please note that the toilets are located next to the information desk, at the far end of the car park. Parking is free, but limited. If you can walk or cycle in, we strongly encourage it.' },
      { speaker: 'Coordinator', text: 'Finally, we have live music from the Hazel Trio from eleven until half past twelve. Enjoy the market, and please support your local growers.' }
    ],
    questions: [
      { q: 'How many stalls are at the market this week?',
        options: ['28', '30', '32', '36'], answer: 2 },
      { q: 'Where can you find sweet pastries?',
        options: ['Stall 5', 'Stall 7', 'Stall 9', 'Stall 11'], answer: 1 },
      { q: 'What time does the live music start?',
        options: ['10:00', '11:00', '12:00', '12:30'], answer: 1 },
      { q: 'Where are the toilets?',
        options: ['next to the main entrance', 'behind the bakery row', 'next to the information desk', 'in the market square'], answer: 2 }
    ]
  },
  {
    id: 'part3',
    partNum: 3,
    partName: 'Academic conversation',
    desc: 'Two students discuss their group research project with their professor.',
    speakers: ['Professor', 'Sofia', 'Raj'],
    dialogue: [
      { speaker: 'Professor', text: 'Alright Sofia, Raj, how\u2019s the climate change project coming along?' },
      { speaker: 'Sofia',     text: 'Hi Professor Khan. We\u2019ve narrowed the topic to coastal erosion in Bangladesh. It felt too broad before.' },
      { speaker: 'Professor', text: 'Good \u2014 focused is better. Why that specific angle?' },
      { speaker: 'Raj',       text: 'Three reasons. There\u2019s strong recent data, it links directly to sea-level rise, and the human displacement element gives us a clear case study.' },
      { speaker: 'Professor', text: 'Excellent. What\u2019s your methodology?' },
      { speaker: 'Sofia',     text: 'We\u2019re doing a mixed-methods approach. Satellite data from the last twenty years for the quantitative side, and interview transcripts from displaced families for the qualitative.' },
      { speaker: 'Professor', text: 'The interview data \u2014 are you accessing it ethically?' },
      { speaker: 'Raj',       text: 'Yes. We\u2019re using an existing dataset from the Dhaka University archive. All consents are on file.' },
      { speaker: 'Professor', text: 'Good. And who\u2019s doing what?' },
      { speaker: 'Raj',       text: 'Sofia is leading the satellite analysis. I\u2019m handling the interview coding. We\u2019ll co-write the discussion.' },
      { speaker: 'Professor', text: 'Sensible division. Any blockers?' },
      { speaker: 'Sofia',     text: 'Our main concern is the satellite software. The university only has three licences and they\u2019re always booked.' },
      { speaker: 'Professor', text: 'Speak to Dr Elena Okafor. She has her own licence and often helps students.' },
      { speaker: 'Sofia',     text: 'Thank you, that\u2019s really helpful.' }
    ],
    questions: [
      { q: 'What is the specific topic of the project?',
        options: ['sea-level rise globally', 'coastal erosion in Bangladesh', 'climate migration in India', 'satellite mapping methods'], answer: 1 },
      { q: 'What is Sofia\u2019s primary responsibility?',
        options: ['interview coding', 'satellite analysis', 'literature review', 'writing the conclusion'], answer: 1 },
      { q: 'What is the main blocker for the project?',
        options: ['lack of recent data', 'ethics approval delays', 'limited software licences', 'interview translation'], answer: 2 },
      { q: 'Who should they contact for help with software?',
        options: ['Professor Khan', 'Dr Elena Okafor', 'the Dhaka University archive', 'the IT department'], answer: 1 }
    ]
  },
  {
    id: 'part4',
    partNum: 4,
    partName: 'Academic lecture',
    desc: 'A brief lecture on the global history of coffee.',
    speakers: ['Lecturer'],
    dialogue: [
      { speaker: 'Lecturer', text: 'Good morning everyone. Today\u2019s lecture covers the global history of coffee \u2014 from a legend in Ethiopia to the three-cup-a-day habit that powers much of the modern world.' },
      { speaker: 'Lecturer', text: 'Coffee\u2019s origin story begins, according to tradition, in the ninth century. A goat herder named Kaldi in the Ethiopian highlands noticed his goats becoming energetic after eating the red berries of a particular shrub. Whether or not the legend is accurate, Ethiopia is almost certainly the botanical birthplace of Coffea arabica.' },
      { speaker: 'Lecturer', text: 'From Ethiopia, coffee moved across the Red Sea to Yemen by the fifteenth century. The Yemeni port of Mocha became the first major coffee-trading hub, which is why the word "mocha" still appears on coffee menus today.' },
      { speaker: 'Lecturer', text: 'Coffee reached Europe in the seventeenth century through the Ottoman Empire. The first coffeehouses in Oxford opened in sixteen fifty, followed closely by London in sixteen fifty-two. These establishments became important spaces for political debate, commerce and literature. In fact, Lloyd\u2019s of London, the insurance giant, began as a coffeehouse.' },
      { speaker: 'Lecturer', text: 'Industrial-scale coffee production shifted to Latin America in the eighteenth and nineteenth centuries. Brazil, which planted its first coffee trees in seventeen twenty-seven, is still the world\u2019s largest producer today, accounting for roughly one-third of global output.' },
      { speaker: 'Lecturer', text: 'The twentieth century brought instant coffee, invented in Switzerland in nineteen thirty-eight by Nestl\u00e9, and the global expansion of chains like Starbucks from the nineteen eighties onwards. Any questions so far?' }
    ],
    questions: [
      { q: 'Where did coffee originate, according to tradition?',
        options: ['Yemen', 'Ethiopia', 'Brazil', 'Oxford'], answer: 1 },
      { q: 'In which century did coffee reach Europe?',
        options: ['fifteenth', 'sixteenth', 'seventeenth', 'eighteenth'], answer: 2 },
      { q: 'When did Oxford\u2019s first coffeehouse open?',
        options: ['1638', '1650', '1652', '1727'], answer: 1 },
      { q: 'How much of the global coffee output is from Brazil?',
        options: ['about one-fifth', 'about one-quarter', 'about one-third', 'about one-half'], answer: 2 }
    ]
  }
];
