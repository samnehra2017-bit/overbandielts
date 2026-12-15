/* OverbandIELTS — vocabulary quizzes.
   12 topics × 7 questions × 4 options. Add topics by pushing new objects.
   Each option has { word, correct?, def, example } so the review screen
   can teach every word, not just the right one. */
window.OB_QUIZZES = [
  {
    id: 'education', title: 'Education',
    questions: [
      {
        sentence: 'The university offers a wide ___ of courses to students.',
        options: [
          { word: 'range', correct: true, def: 'A variety of different things of the same type.', example: 'The shop stocks a wide range of books.' },
          { word: 'room', def: 'Space available for something.', example: 'There’s plenty of room in the car.' },
          { word: 'table', def: 'A piece of furniture with a flat top, or a display of data.', example: 'Put the plates on the table.' },
          { word: 'line', def: 'A long narrow continuous mark; a sequence.', example: 'Draw a straight line across the page.' }
        ]
      },
      {
        sentence: 'Students are expected to ___ regularly to class discussions.',
        options: [
          { word: 'contribute', correct: true, def: 'Give something, like ideas, to help a shared goal.', example: 'Everyone contributed ideas to the plan.' },
          { word: 'disappear', def: 'Stop being visible.', example: 'The sun disappeared behind the clouds.' },
          { word: 'argue', def: 'Disagree in words.', example: 'They argue about politics every evening.' },
          { word: 'memorise', def: 'Learn something by heart.', example: 'Actors have to memorise long scripts.' }
        ]
      },
      {
        sentence: 'Her ___ research on climate change was published last month.',
        options: [
          { word: 'groundbreaking', correct: true, def: 'Highly original and new in its field.', example: 'The scientist’s groundbreaking paper changed the field.' },
          { word: 'outdated', def: 'No longer useful or current.', example: 'The map is outdated and inaccurate.' },
          { word: 'unfinished', def: 'Not yet completed.', example: 'She left her essay unfinished.' },
          { word: 'amusing', def: 'Mildly funny or entertaining.', example: 'He told an amusing story at dinner.' }
        ]
      },
      {
        sentence: 'Tuition fees have ___ sharply over the last decade.',
        options: [
          { word: 'risen', correct: true, def: 'Gone up in amount or level.', example: 'Prices have risen every year.' },
          { word: 'dropped', def: 'Fallen or decreased.', example: 'Temperatures dropped overnight.' },
          { word: 'stopped', def: 'Ceased moving or operating.', example: 'The clock has stopped working.' },
          { word: 'vanished', def: 'Disappeared completely.', example: 'The old traditions have vanished.' }
        ]
      },
      {
        sentence: 'The scholarship was awarded to the most ___ candidate.',
        options: [
          { word: 'deserving', correct: true, def: 'Worthy of help, reward or praise.', example: 'The charity supports deserving students.' },
          { word: 'hesitant', def: 'Slow to act because of doubt.', example: 'She was hesitant to speak in public.' },
          { word: 'boring', def: 'Not interesting at all.', example: 'The meeting was long and boring.' },
          { word: 'wealthy', def: 'Having a lot of money.', example: 'The wealthy donor funded the library.' }
        ]
      },
      {
        sentence: 'Online learning has ___ access to education in rural areas.',
        options: [
          { word: 'expanded', correct: true, def: 'Made larger in area or scope.', example: 'The company expanded into new markets.' },
          { word: 'shrunk', def: 'Become smaller.', example: 'My jumper shrunk in the wash.' },
          { word: 'ignored', def: 'Chose not to notice.', example: 'He ignored my message.' },
          { word: 'repeated', def: 'Done again.', example: 'The teacher repeated the question.' }
        ]
      },
      {
        sentence: 'The curriculum needs to be ___ to reflect modern industries.',
        options: [
          { word: 'overhauled', correct: true, def: 'Thoroughly renewed or improved.', example: 'The whole system needs overhauling.' },
          { word: 'preserved', def: 'Kept in original form.', example: 'Old traditions should be preserved.' },
          { word: 'celebrated', def: 'Marked with joy or recognition.', example: 'We celebrated her birthday yesterday.' },
          { word: 'borrowed', def: 'Taken temporarily.', example: 'I borrowed his bike for the weekend.' }
        ]
      }
    ]
  },
  {
    id: 'health', title: 'Health & Fitness',
    questions: [
      {
        sentence: 'Eating vegetables is essential for a ___ diet.',
        options: [
          { word: 'balanced', correct: true, def: 'Having the right proportions of different things.', example: 'A balanced meal has protein and vegetables.' },
          { word: 'empty', def: 'Having nothing inside.', example: 'The fridge was empty.' },
          { word: 'angry', def: 'Feeling strong annoyance.', example: 'He became angry about the delay.' },
          { word: 'noisy', def: 'Full of sound.', example: 'The classroom was noisy at lunchtime.' }
        ]
      },
      {
        sentence: 'Regular exercise can help ___ the risk of heart disease.',
        options: [
          { word: 'reduce', correct: true, def: 'Make smaller in size, amount or degree.', example: 'Try to reduce your sugar intake.' },
          { word: 'expand', def: 'Make larger.', example: 'The company plans to expand next year.' },
          { word: 'hide', def: 'Put out of sight.', example: 'She hid the keys under a cushion.' },
          { word: 'produce', def: 'Make or manufacture.', example: 'The factory produces furniture.' }
        ]
      },
      {
        sentence: 'Many people find it difficult to ___ a healthy lifestyle long-term.',
        options: [
          { word: 'maintain', correct: true, def: 'Keep going at the same level.', example: 'It’s hard to maintain concentration all day.' },
          { word: 'forget', def: 'Fail to remember.', example: 'I forget names easily.' },
          { word: 'avoid', def: 'Keep away from.', example: 'Avoid eating too much salt.' },
          { word: 'prove', def: 'Show something is true.', example: 'Can you prove you were there?' }
        ]
      },
      {
        sentence: 'Doctors recommend an ___ amount of sleep each night.',
        options: [
          { word: 'adequate', correct: true, def: 'Enough for the purpose.', example: 'Make sure you get adequate rest.' },
          { word: 'enormous', def: 'Very large.', example: 'The elephant was enormous.' },
          { word: 'optional', def: 'Not required.', example: 'The second tour is optional.' },
          { word: 'awkward', def: 'Uncomfortable or difficult.', example: 'There was an awkward silence.' }
        ]
      },
      {
        sentence: 'Stress can ___ a wide range of health problems if ignored.',
        options: [
          { word: 'trigger', correct: true, def: 'Cause something to happen.', example: 'Pollen can trigger allergies.' },
          { word: 'cure', def: 'Make someone healthy again.', example: 'The treatment cured her infection.' },
          { word: 'postpone', def: 'Delay to a later time.', example: 'The match was postponed due to rain.' },
          { word: 'celebrate', def: 'Mark an event with joy.', example: 'They celebrated their anniversary.' }
        ]
      },
      {
        sentence: 'Vaccination has ___ the spread of many infectious diseases.',
        options: [
          { word: 'curbed', correct: true, def: 'Restricted or kept in check.', example: 'New laws curbed the pollution levels.' },
          { word: 'caused', def: 'Made happen.', example: 'The storm caused heavy damage.' },
          { word: 'doubled', def: 'Became twice as much.', example: 'Prices have doubled since 2020.' },
          { word: 'ignored', def: 'Chose not to notice.', example: 'He ignored the warning sign.' }
        ]
      },
      {
        sentence: 'Many chronic illnesses can be ___ through diet and exercise.',
        options: [
          { word: 'mitigated', correct: true, def: 'Made less severe or painful.', example: 'Early action mitigated the damage.' },
          { word: 'intensified', def: 'Made stronger or greater.', example: 'The storm intensified overnight.' },
          { word: 'confirmed', def: 'Established as true.', example: 'The lab confirmed the results.' },
          { word: 'translated', def: 'Changed from one language to another.', example: 'The book was translated into Hindi.' }
        ]
      }
    ]
  },
  {
    id: 'environment', title: 'Environment & Climate',
    questions: [
      {
        sentence: 'Plastic waste is a major ___ to ocean life.',
        options: [
          { word: 'threat', correct: true, def: 'Something likely to cause harm.', example: 'Smoking is a threat to health.' },
          { word: 'gift', def: 'Something given freely.', example: 'She gave him a birthday gift.' },
          { word: 'reward', def: 'Something given for effort or achievement.', example: 'Hard work has its own reward.' },
          { word: 'hobby', def: 'An activity done for pleasure.', example: 'His hobby is painting.' }
        ]
      },
      {
        sentence: 'Deforestation ___ to climate change in significant ways.',
        options: [
          { word: 'contributes', correct: true, def: 'Helps to cause or create something.', example: 'Diet contributes to overall health.' },
          { word: 'apologises', def: 'Says sorry.', example: 'He apologises every time he’s late.' },
          { word: 'hurries', def: 'Moves quickly.', example: 'She hurries to catch the bus.' },
          { word: 'forbids', def: 'Officially stops something.', example: 'The law forbids smoking indoors.' }
        ]
      },
      {
        sentence: 'Many species are on the ___ of extinction.',
        options: [
          { word: 'verge', correct: true, def: 'The edge or brink of something.', example: 'He was on the verge of tears.' },
          { word: 'surface', def: 'The outside layer of something.', example: 'The surface of the lake was calm.' },
          { word: 'habit', def: 'Regular behaviour.', example: 'Reading is a healthy habit.' },
          { word: 'plenty', def: 'A large quantity.', example: 'There’s plenty of food for everyone.' }
        ]
      },
      {
        sentence: 'Recycling helps to ___ natural resources.',
        options: [
          { word: 'conserve', correct: true, def: 'Protect from loss or harm.', example: 'We must conserve water during droughts.' },
          { word: 'waste', def: 'Use carelessly.', example: 'Don’t waste paper.' },
          { word: 'ignore', def: 'Fail to notice.', example: 'She ignored the sign.' },
          { word: 'hide', def: 'Put out of sight.', example: 'He hid the letter in his drawer.' }
        ]
      },
      {
        sentence: 'Renewable energy is a ___ alternative to fossil fuels.',
        options: [
          { word: 'viable', correct: true, def: 'Capable of working successfully.', example: 'Wind power is now a viable option.' },
          { word: 'strict', def: 'Demanding complete obedience.', example: 'The school has strict rules.' },
          { word: 'random', def: 'Lacking any pattern.', example: 'She chose a random seat.' },
          { word: 'distant', def: 'Far away.', example: 'The village is distant from the city.' }
        ]
      },
      {
        sentence: 'Air pollution has ___ in major cities over the last decade.',
        options: [
          { word: 'worsened', correct: true, def: 'Become worse.', example: 'The weather has worsened overnight.' },
          { word: 'vanished', def: 'Completely disappeared.', example: 'The money has vanished.' },
          { word: 'doubted', def: 'Felt uncertain about.', example: 'She doubted his story.' },
          { word: 'celebrated', def: 'Marked with joy.', example: 'We celebrated her promotion.' }
        ]
      },
      {
        sentence: 'Rising sea levels pose an ___ threat to coastal communities.',
        options: [
          { word: 'imminent', correct: true, def: 'About to happen soon.', example: 'A storm is imminent.' },
          { word: 'ancient', def: 'Very old.', example: 'Rome has ancient ruins.' },
          { word: 'hidden', def: 'Out of sight.', example: 'The treasure was hidden in a cave.' },
          { word: 'pleasant', def: 'Enjoyable.', example: 'We had a pleasant evening.' }
        ]
      }
    ]
  },
  {
    id: 'technology', title: 'Technology',
    questions: [
      {
        sentence: 'Smartphones have become an ___ part of daily life.',
        options: [
          { word: 'essential', correct: true, def: 'Absolutely necessary.', example: 'Water is essential for life.' },
          { word: 'optional', def: 'Not required.', example: 'Dessert is optional.' },
          { word: 'distant', def: 'Far away.', example: 'The event feels distant now.' },
          { word: 'awkward', def: 'Uncomfortable or difficult.', example: 'He gave an awkward smile.' }
        ]
      },
      {
        sentence: 'Technology is ___ at an unprecedented rate.',
        options: [
          { word: 'evolving', correct: true, def: 'Changing and developing over time.', example: 'Languages are always evolving.' },
          { word: 'cooking', def: 'Preparing food with heat.', example: 'She’s cooking dinner.' },
          { word: 'sleeping', def: 'Resting with closed eyes.', example: 'The baby is sleeping.' },
          { word: 'apologising', def: 'Saying sorry.', example: 'He kept apologising for the mistake.' }
        ]
      },
      {
        sentence: 'Many jobs are being ___ by automation.',
        options: [
          { word: 'replaced', correct: true, def: 'Taken the place of.', example: 'Cash is being replaced by digital payments.' },
          { word: 'invented', def: 'Created for the first time.', example: 'Edison invented the light bulb.' },
          { word: 'forgiven', def: 'Pardoned for a wrong.', example: 'She forgave his rudeness.' },
          { word: 'repeated', def: 'Done again.', example: 'He repeated the question.' }
        ]
      },
      {
        sentence: 'Social media has ___ how people communicate with each other.',
        options: [
          { word: 'transformed', correct: true, def: 'Changed completely in form or appearance.', example: 'The city has been transformed in ten years.' },
          { word: 'stopped', def: 'Ceased to happen.', example: 'The rain has stopped.' },
          { word: 'discouraged', def: 'Caused to lose hope or enthusiasm.', example: 'The bad weather discouraged visitors.' },
          { word: 'ignored', def: 'Failed to pay attention to.', example: 'He ignored my advice.' }
        ]
      },
      {
        sentence: 'Cybercrime is a growing ___ for businesses worldwide.',
        options: [
          { word: 'concern', correct: true, def: 'A worry or anxiety.', example: 'Food safety is a serious concern.' },
          { word: 'holiday', def: 'A period of rest or celebration.', example: 'We’re on holiday next week.' },
          { word: 'product', def: 'Something made for sale.', example: 'The product sold out quickly.' },
          { word: 'benefit', def: 'An advantage or gain.', example: 'Exercise has many health benefits.' }
        ]
      },
      {
        sentence: 'Artificial intelligence will ___ many aspects of healthcare.',
        options: [
          { word: 'revolutionise', correct: true, def: 'Change something radically or fundamentally.', example: 'The internet revolutionised shopping.' },
          { word: 'postpone', def: 'Delay until later.', example: 'The event was postponed.' },
          { word: 'weaken', def: 'Make less strong.', example: 'The injury weakened his leg.' },
          { word: 'forgive', def: 'Stop feeling angry about.', example: 'She forgave his mistake.' }
        ]
      },
      {
        sentence: 'Privacy concerns are often ___ by the convenience of smart devices.',
        options: [
          { word: 'outweighed', correct: true, def: 'More important than, when compared.', example: 'The benefits outweigh the risks.' },
          { word: 'rejected', def: 'Refused to accept.', example: 'They rejected his offer.' },
          { word: 'shouted', def: 'Spoke very loudly.', example: 'He shouted across the street.' },
          { word: 'discovered', def: 'Found for the first time.', example: 'Scientists discovered a new species.' }
        ]
      }
    ]
  },
  {
    id: 'travel', title: 'Travel & Tourism',
    questions: [
      {
        sentence: 'Tourists often visit famous ___ in big cities.',
        options: [
          { word: 'landmarks', correct: true, def: 'Famous or easily recognised places.', example: 'The Eiffel Tower is a famous landmark.' },
          { word: 'hospitals', def: 'Places where sick people are treated.', example: 'She works at the children’s hospital.' },
          { word: 'offices', def: 'Rooms where business work is done.', example: 'His office is on the third floor.' },
          { word: 'habits', def: 'Regular behaviours.', example: 'He has good study habits.' }
        ]
      },
      {
        sentence: 'The hotel offers a wide range of ___ for its guests.',
        options: [
          { word: 'amenities', correct: true, def: 'Facilities that make a place pleasant to use.', example: 'The flat has all modern amenities.' },
          { word: 'insects', def: 'Small creatures with six legs.', example: 'Mosquitoes are annoying insects.' },
          { word: 'apologies', def: 'Statements of regret.', example: 'He offered his apologies for being late.' },
          { word: 'rules', def: 'Statements telling what must be done.', example: 'The rules must be followed.' }
        ]
      },
      {
        sentence: 'The tour guide was very ___ about the city’s history.',
        options: [
          { word: 'knowledgeable', correct: true, def: 'Having a lot of information about something.', example: 'She’s knowledgeable about Indian cinema.' },
          { word: 'shy', def: 'Nervous in company.', example: 'The shy child hid behind her mother.' },
          { word: 'confused', def: 'Unable to think clearly.', example: 'He looked confused by the directions.' },
          { word: 'dangerous', def: 'Likely to cause harm.', example: 'It’s dangerous to drive without a seatbelt.' }
        ]
      },
      {
        sentence: 'The ancient ruins ___ thousands of visitors every year.',
        options: [
          { word: 'attract', correct: true, def: 'Draw towards something.', example: 'Flowers attract bees.' },
          { word: 'forbid', def: 'Officially refuse to allow.', example: 'The park forbids dogs.' },
          { word: 'replace', def: 'Take the place of.', example: 'We replaced the old TV.' },
          { word: 'warn', def: 'Inform about possible danger.', example: 'The sign warns of falling rocks.' }
        ]
      },
      {
        sentence: 'Mass tourism can have a ___ impact on local communities.',
        options: [
          { word: 'detrimental', correct: true, def: 'Causing harm.', example: 'Smoking is detrimental to health.' },
          { word: 'joyful', def: 'Full of happiness.', example: 'It was a joyful occasion.' },
          { word: 'fictional', def: 'Not real; from a story.', example: 'Sherlock Holmes is a fictional character.' },
          { word: 'reliable', def: 'Able to be trusted.', example: 'She’s a reliable colleague.' }
        ]
      },
      {
        sentence: 'Many travellers are seeking more ___ experiences away from crowded cities.',
        options: [
          { word: 'authentic', correct: true, def: 'Real and genuine.', example: 'We ate authentic Thai food.' },
          { word: 'noisy', def: 'Full of sound.', example: 'The market was noisy and crowded.' },
          { word: 'expensive', def: 'Costing a lot of money.', example: 'That restaurant is expensive.' },
          { word: 'processed', def: 'Treated or prepared in a factory.', example: 'Avoid too much processed food.' }
        ]
      },
      {
        sentence: 'Sustainable tourism aims to ___ the negative effects of travel.',
        options: [
          { word: 'minimise', correct: true, def: 'Reduce to the smallest possible amount.', example: 'Minimise your screen time at night.' },
          { word: 'advertise', def: 'Publicly promote.', example: 'The shop advertised a sale.' },
          { word: 'hesitate', def: 'Pause before acting due to doubt.', example: 'Don’t hesitate to call me.' },
          { word: 'continue', def: 'Keep happening without stopping.', example: 'The rain continued all day.' }
        ]
      }
    ]
  },
  {
    id: 'work', title: 'Work & Career',
    questions: [
      {
        sentence: 'She has a lot of ___ working in marketing.',
        options: [
          { word: 'experience', correct: true, def: 'Knowledge or skill gained from doing something.', example: 'She has years of teaching experience.' },
          { word: 'furniture', def: 'Movable items for a room.', example: 'The office furniture is new.' },
          { word: 'weather', def: 'Atmospheric conditions.', example: 'The weather is lovely today.' },
          { word: 'traffic', def: 'Vehicles moving on roads.', example: 'Traffic was heavy this morning.' }
        ]
      },
      {
        sentence: 'The new policy will ___ all employees equally.',
        options: [
          { word: 'affect', correct: true, def: 'Have an impact on.', example: 'The weather affects my mood.' },
          { word: 'repeat', def: 'Do or say again.', example: 'Please repeat your name.' },
          { word: 'publish', def: 'Make available to the public.', example: 'The report was published online.' },
          { word: 'prevent', def: 'Stop from happening.', example: 'Hand-washing prevents infections.' }
        ]
      },
      {
        sentence: 'She was ___ to a senior position after only two years.',
        options: [
          { word: 'promoted', correct: true, def: 'Given a more senior job.', example: 'He was promoted to manager.' },
          { word: 'demoted', def: 'Given a less senior job.', example: 'She was demoted after the error.' },
          { word: 'recruited', def: 'Hired to join an organisation.', example: 'The firm recruited ten new graduates.' },
          { word: 'fired', def: 'Dismissed from a job.', example: 'He was fired for poor performance.' }
        ]
      },
      {
        sentence: 'Most companies now expect employees to be ___ with new technology.',
        options: [
          { word: 'familiar', correct: true, def: 'Well known to someone; comfortable with.', example: 'The road home is familiar.' },
          { word: 'surprised', def: 'Feeling sudden shock.', example: 'I was surprised by the news.' },
          { word: 'fatigued', def: 'Very tired.', example: 'After the match, the players were fatigued.' },
          { word: 'hopeful', def: 'Feeling optimism.', example: 'She was hopeful about the result.' }
        ]
      },
      {
        sentence: 'Good communication is a ___ skill in any workplace.',
        options: [
          { word: 'vital', correct: true, def: 'Absolutely essential.', example: 'Water is vital for life.' },
          { word: 'tiny', def: 'Extremely small.', example: 'A tiny insect landed on the leaf.' },
          { word: 'optional', def: 'Not required.', example: 'The tour is optional.' },
          { word: 'visible', def: 'Able to be seen.', example: 'The mountain was visible from miles away.' }
        ]
      },
      {
        sentence: 'Many graduates struggle to ___ with the demands of their first job.',
        options: [
          { word: 'cope', correct: true, def: 'Deal successfully with a difficulty.', example: 'She copes well under pressure.' },
          { word: 'borrow', def: 'Take temporarily.', example: 'May I borrow your pen?' },
          { word: 'remember', def: 'Keep in mind.', example: 'Remember to lock the door.' },
          { word: 'postpone', def: 'Delay to a later time.', example: 'Let’s postpone the meeting.' }
        ]
      },
      {
        sentence: 'Flexible working arrangements can boost employee ___.',
        options: [
          { word: 'productivity', correct: true, def: 'The rate of useful output or efficiency.', example: 'Flexible hours can improve productivity.' },
          { word: 'turnover', def: 'The rate at which employees leave and are replaced.', example: 'High turnover is a problem for the company.' },
          { word: 'shortage', def: 'A lack of something.', example: 'There’s a shortage of teachers.' },
          { word: 'visibility', def: 'How easily something can be seen.', example: 'Visibility was poor in the fog.' }
        ]
      }
    ]
  },
  {
    id: 'media', title: 'Media & Communication',
    questions: [
      {
        sentence: 'The news channel broadcasts ___ events from around the world.',
        options: [
          { word: 'current', correct: true, def: 'Happening now; of the present time.', example: 'She’s up to date with current events.' },
          { word: 'ancient', def: 'Very old.', example: 'Egypt has ancient monuments.' },
          { word: 'hungry', def: 'Wanting food.', example: 'I’m hungry; let’s eat.' },
          { word: 'simple', def: 'Easy; not complicated.', example: 'The recipe is simple.' }
        ]
      },
      {
        sentence: 'Social media allows users to ___ their opinions quickly.',
        options: [
          { word: 'share', correct: true, def: 'Give a portion of something to others.', example: 'She shared her lunch with me.' },
          { word: 'erase', def: 'Remove completely.', example: 'Erase that line and try again.' },
          { word: 'postpone', def: 'Delay until later.', example: 'We postponed the picnic.' },
          { word: 'ignore', def: 'Fail to notice or respond to.', example: 'He ignored the warning.' }
        ]
      },
      {
        sentence: 'The newspaper’s ___ decreased after it moved online.',
        options: [
          { word: 'circulation', correct: true, def: 'The number of copies of a newspaper sold.', example: 'The magazine has a wide circulation.' },
          { word: 'temperature', def: 'How hot or cold something is.', example: 'The temperature dropped overnight.' },
          { word: 'furniture', def: 'Movable items in a room.', example: 'New office furniture arrived.' },
          { word: 'landscape', def: 'All the visible features of an area of land.', example: 'The Himalayan landscape is breathtaking.' }
        ]
      },
      {
        sentence: 'Journalists must verify their ___ before publishing.',
        options: [
          { word: 'sources', correct: true, def: 'Places where information comes from.', example: 'Always cite your sources.' },
          { word: 'apologies', def: 'Statements of regret.', example: 'She offered her apologies.' },
          { word: 'patterns', def: 'Regular arrangements.', example: 'The fabric has a floral pattern.' },
          { word: 'shadows', def: 'Dark shapes caused by blocking light.', example: 'Shadows grew longer in the evening.' }
        ]
      },
      {
        sentence: 'The media plays a ___ role in shaping public opinion.',
        options: [
          { word: 'crucial', correct: true, def: 'Extremely important.', example: 'Teamwork is crucial to success.' },
          { word: 'hidden', def: 'Out of sight.', example: 'The key was hidden under a plant.' },
          { word: 'quiet', def: 'Making little noise.', example: 'The library is quiet.' },
          { word: 'distant', def: 'Far away.', example: 'We heard a distant bell.' }
        ]
      },
      {
        sentence: 'Misinformation can ___ rapidly through social networks.',
        options: [
          { word: 'spread', correct: true, def: 'Move to cover a wider area.', example: 'The fire spread quickly.' },
          { word: 'shrink', def: 'Become smaller.', example: 'The jumper shrunk in the dryer.' },
          { word: 'waste', def: 'Use carelessly.', example: 'Don’t waste water.' },
          { word: 'apologise', def: 'Say sorry.', example: 'I apologise for the delay.' }
        ]
      },
      {
        sentence: 'The documentary offered a ___ look at the issue of homelessness.',
        options: [
          { word: 'nuanced', correct: true, def: 'Showing subtle differences and complexity.', example: 'Her answer was nuanced and thoughtful.' },
          { word: 'hostile', def: 'Unfriendly or opposed.', example: 'The crowd was hostile.' },
          { word: 'tiny', def: 'Extremely small.', example: 'A tiny bird landed on the branch.' },
          { word: 'random', def: 'Lacking any pattern or purpose.', example: 'She chose a random book.' }
        ]
      }
    ]
  },
  {
    id: 'society', title: 'Society & Culture',
    questions: [
      {
        sentence: 'People from different ___ live together in large cities.',
        options: [
          { word: 'backgrounds', correct: true, def: 'Family, class, or cultural history.', example: 'The team has members from many backgrounds.' },
          { word: 'buildings', def: 'Structures with walls and a roof.', example: 'Historic buildings line the street.' },
          { word: 'windows', def: 'Openings in walls for air and light.', example: 'Clean the windows, please.' },
          { word: 'habits', def: 'Regular behaviours.', example: 'Good habits take time to form.' }
        ]
      },
      {
        sentence: 'Festivals are an important part of our ___ identity.',
        options: [
          { word: 'cultural', correct: true, def: 'Related to the customs and arts of a society.', example: 'India has a rich cultural heritage.' },
          { word: 'physical', def: 'Related to the body.', example: 'Physical exercise is important.' },
          { word: 'chemical', def: 'Related to chemistry.', example: 'Chemical reactions can be dangerous.' },
          { word: 'financial', def: 'Related to money.', example: 'Financial planning is wise.' }
        ]
      },
      {
        sentence: 'Many traditional customs are slowly ___ in modern society.',
        options: [
          { word: 'fading', correct: true, def: 'Becoming less visible or less important.', example: 'The colours are fading in the sun.' },
          { word: 'repeating', def: 'Happening again.', example: 'History has a way of repeating.' },
          { word: 'entering', def: 'Going in.', example: 'She was entering the building.' },
          { word: 'completing', def: 'Finishing.', example: 'He is completing his degree.' }
        ]
      },
      {
        sentence: 'Governments should ___ cultural diversity within their borders.',
        options: [
          { word: 'promote', correct: true, def: 'Support or actively encourage.', example: 'The campaign promotes healthy eating.' },
          { word: 'demolish', def: 'Pull down or destroy.', example: 'They demolished the old warehouse.' },
          { word: 'weaken', def: 'Make less strong.', example: 'Illness weakened his legs.' },
          { word: 'hide', def: 'Put out of sight.', example: 'She hid the gift behind the sofa.' }
        ]
      },
      {
        sentence: 'Rapid urbanisation has ___ many rural traditions.',
        options: [
          { word: 'eroded', correct: true, def: 'Gradually worn or weakened.', example: 'Trust between the two groups has eroded.' },
          { word: 'strengthened', def: 'Made stronger.', example: 'The deal strengthened their partnership.' },
          { word: 'rewarded', def: 'Given something for an achievement.', example: 'She was rewarded for her honesty.' },
          { word: 'translated', def: 'Changed into another language.', example: 'The book has been translated.' }
        ]
      },
      {
        sentence: 'Social inequality continues to be a ___ issue in many countries.',
        options: [
          { word: 'pressing', correct: true, def: 'Urgently needing attention.', example: 'We have a pressing deadline.' },
          { word: 'forgotten', def: 'Not remembered.', example: 'The event was long forgotten.' },
          { word: 'peaceful', def: 'Calm and quiet.', example: 'The garden was peaceful.' },
          { word: 'optional', def: 'Not required.', example: 'Attendance is optional.' }
        ]
      },
      {
        sentence: 'A sense of community has been ___ by the rise of digital life.',
        options: [
          { word: 'undermined', correct: true, def: 'Weakened gradually.', example: 'Repeated criticism undermined her confidence.' },
          { word: 'advertised', def: 'Publicly promoted.', example: 'The job was advertised online.' },
          { word: 'discovered', def: 'Found for the first time.', example: 'Scientists discovered a new planet.' },
          { word: 'celebrated', def: 'Marked with joy.', example: 'We celebrated her birthday.' }
        ]
      }
    ]
  },
  {
    id: 'nature', title: 'Nature & Wildlife',
    questions: [
      {
        sentence: 'Wildlife parks protect many ___ species.',
        options: [
          { word: 'rare', correct: true, def: 'Not found or occurring very often.', example: 'Rare coins can be valuable.' },
          { word: 'noisy', def: 'Making much sound.', example: 'The parrot is noisy.' },
          { word: 'hungry', def: 'Needing food.', example: 'The cat looks hungry.' },
          { word: 'cheap', def: 'Low in price.', example: 'Vegetables are cheap in season.' }
        ]
      },
      {
        sentence: 'Forests ___ many different kinds of animals and plants.',
        options: [
          { word: 'contain', correct: true, def: 'Hold within; include.', example: 'The box contains old photos.' },
          { word: 'advertise', def: 'Publicly promote.', example: 'The gym advertised a discount.' },
          { word: 'forgive', def: 'Stop feeling angry about.', example: 'She forgave his rude remark.' },
          { word: 'waste', def: 'Use carelessly.', example: 'Don’t waste paper.' }
        ]
      },
      {
        sentence: 'Hunting has ___ the population of many large mammals.',
        options: [
          { word: 'reduced', correct: true, def: 'Made smaller in amount.', example: 'We’ve reduced our sugar use.' },
          { word: 'increased', def: 'Made larger in amount.', example: 'The company increased its staff.' },
          { word: 'surprised', def: 'Caused sudden shock.', example: 'Her answer surprised me.' },
          { word: 'published', def: 'Made publicly available.', example: 'Her novel was published last year.' }
        ]
      },
      {
        sentence: 'The rainforest is home to an ___ variety of insect species.',
        options: [
          { word: 'extensive', correct: true, def: 'Covering a large area or wide range.', example: 'She has extensive experience in teaching.' },
          { word: 'optional', def: 'Not required.', example: 'The trip is optional.' },
          { word: 'boring', def: 'Not interesting.', example: 'The documentary was boring.' },
          { word: 'awkward', def: 'Uncomfortable or difficult.', example: 'There was an awkward pause.' }
        ]
      },
      {
        sentence: 'Many bird species are ___ to a specific region or climate.',
        options: [
          { word: 'native', correct: true, def: 'Originating from a particular place.', example: 'Tigers are native to Asia.' },
          { word: 'distant', def: 'Far away.', example: 'A distant mountain was visible.' },
          { word: 'loud', def: 'Producing much sound.', example: 'The engine was loud.' },
          { word: 'fictional', def: 'From a story, not real.', example: 'Hogwarts is a fictional school.' }
        ]
      },
      {
        sentence: 'Climate change is ___ ecosystems around the world.',
        options: [
          { word: 'disrupting', correct: true, def: 'Interrupting the normal course of.', example: 'Protests disrupted the traffic.' },
          { word: 'repeating', def: 'Doing again.', example: 'He repeated the question.' },
          { word: 'advertising', def: 'Publicly promoting.', example: 'The store is advertising a sale.' },
          { word: 'memorising', def: 'Learning by heart.', example: 'She memorised her speech.' }
        ]
      },
      {
        sentence: 'Conservation efforts aim to ___ the survival of endangered species.',
        options: [
          { word: 'ensure', correct: true, def: 'Make certain that something happens.', example: 'Ensure all doors are locked.' },
          { word: 'weaken', def: 'Make less strong.', example: 'The illness weakened his heart.' },
          { word: 'postpone', def: 'Delay to a later time.', example: 'They postponed the trip.' },
          { word: 'advertise', def: 'Publicly promote.', example: 'The shop advertised the sale.' }
        ]
      }
    ]
  },
  {
    id: 'food', title: 'Food & Eating',
    questions: [
      {
        sentence: 'A ___ breakfast gives you energy for the day.',
        options: [
          { word: 'healthy', correct: true, def: 'Good for the body.', example: 'A healthy diet prevents disease.' },
          { word: 'empty', def: 'Containing nothing.', example: 'The fridge is empty.' },
          { word: 'noisy', def: 'Making much sound.', example: 'The café was noisy.' },
          { word: 'distant', def: 'Far away.', example: 'The coast is distant from here.' }
        ]
      },
      {
        sentence: 'Chefs use fresh ___ to create delicious dishes.',
        options: [
          { word: 'ingredients', correct: true, def: 'Items used to make a dish.', example: 'Flour and eggs are basic ingredients.' },
          { word: 'arguments', def: 'Reasons given in disagreement.', example: 'Their arguments lasted hours.' },
          { word: 'habits', def: 'Regular behaviours.', example: 'Good habits help success.' },
          { word: 'excuses', def: 'Reasons given to avoid blame.', example: 'He always makes excuses.' }
        ]
      },
      {
        sentence: 'Many people prefer organic food because it is free of ___.',
        options: [
          { word: 'chemicals', correct: true, def: 'Substances used or produced in chemistry.', example: 'Avoid harsh chemicals when cleaning.' },
          { word: 'memories', def: 'Things remembered.', example: 'Old photos bring back memories.' },
          { word: 'apologies', def: 'Expressions of regret.', example: 'Her apologies were sincere.' },
          { word: 'customs', def: 'Traditional practices.', example: 'Local customs vary.' }
        ]
      },
      {
        sentence: 'Fast food restaurants have ___ widely in Asia.',
        options: [
          { word: 'expanded', correct: true, def: 'Grown larger in size or number.', example: 'The chain has expanded globally.' },
          { word: 'shrunk', def: 'Become smaller.', example: 'The shirt shrunk in the wash.' },
          { word: 'forgiven', def: 'Pardoned.', example: 'He forgave her mistake.' },
          { word: 'hesitated', def: 'Paused in uncertainty.', example: 'She hesitated before answering.' }
        ]
      },
      {
        sentence: 'Sugar and salt should be ___ in a balanced diet.',
        options: [
          { word: 'limited', correct: true, def: 'Restricted in amount.', example: 'Screen time should be limited.' },
          { word: 'doubled', def: 'Became twice as much.', example: 'Sales doubled in a year.' },
          { word: 'celebrated', def: 'Marked with joy.', example: 'We celebrated her exam results.' },
          { word: 'remembered', def: 'Kept in mind.', example: 'I remembered his birthday.' }
        ]
      },
      {
        sentence: 'Food labels help consumers make ___ choices.',
        options: [
          { word: 'informed', correct: true, def: 'Based on good knowledge.', example: 'An informed decision needs good research.' },
          { word: 'random', def: 'Without pattern.', example: 'She picked a random seat.' },
          { word: 'boring', def: 'Not interesting.', example: 'The speech was boring.' },
          { word: 'angry', def: 'Feeling strong annoyance.', example: 'The crowd grew angry.' }
        ]
      },
      {
        sentence: 'A varied diet is ___ to maintaining long-term health.',
        options: [
          { word: 'integral', correct: true, def: 'Essential; a necessary part of.', example: 'Trust is integral to a friendship.' },
          { word: 'irrelevant', def: 'Not connected to the subject.', example: 'His comment was irrelevant.' },
          { word: 'hostile', def: 'Unfriendly.', example: 'The look on his face was hostile.' },
          { word: 'shallow', def: 'Not deep.', example: 'The river is shallow here.' }
        ]
      }
    ]
  },
  {
    id: 'cities', title: 'Cities & Urban Life',
    questions: [
      {
        sentence: 'Public transport reduces ___ in city centres.',
        options: [
          { word: 'traffic', correct: true, def: 'Vehicles moving on roads.', example: 'Traffic is heavy at rush hour.' },
          { word: 'weather', def: 'Atmospheric conditions.', example: 'The weather turned stormy.' },
          { word: 'temperature', def: 'Degree of heat.', example: 'The temperature rose today.' },
          { word: 'furniture', def: 'Movable items in a room.', example: 'New furniture was delivered.' }
        ]
      },
      {
        sentence: 'City life can be ___ for people who grew up in villages.',
        options: [
          { word: 'overwhelming', correct: true, def: 'Too much to deal with emotionally.', example: 'Her new job became overwhelming.' },
          { word: 'distant', def: 'Far away.', example: 'A distant friend called.' },
          { word: 'optional', def: 'Not required.', example: 'Dessert is optional.' },
          { word: 'ancient', def: 'Very old.', example: 'Delhi has ancient monuments.' }
        ]
      },
      {
        sentence: 'Green spaces provide a ___ from the stress of urban life.',
        options: [
          { word: 'retreat', correct: true, def: 'A quiet place to escape to.', example: 'The hills are a weekend retreat.' },
          { word: 'waste', def: 'Something no longer useful.', example: 'Reduce food waste at home.' },
          { word: 'shortage', def: 'A lack of something.', example: 'There’s a water shortage.' },
          { word: 'warning', def: 'A notice of possible danger.', example: 'He ignored the warning.' }
        ]
      },
      {
        sentence: 'Many cities face ___ problems like pollution and overcrowding.',
        options: [
          { word: 'serious', correct: true, def: 'Important or demanding attention.', example: 'We have a serious problem.' },
          { word: 'joyful', def: 'Full of happiness.', example: 'It was a joyful celebration.' },
          { word: 'tiny', def: 'Extremely small.', example: 'A tiny insect landed.' },
          { word: 'fictional', def: 'Not real; from a story.', example: 'The characters are fictional.' }
        ]
      },
      {
        sentence: 'Urban planners must consider ___ transport options.',
        options: [
          { word: 'sustainable', correct: true, def: 'Able to continue without harming resources.', example: 'Solar power is a sustainable solution.' },
          { word: 'random', def: 'Lacking pattern.', example: 'A random stranger helped me.' },
          { word: 'wealthy', def: 'Having a lot of money.', example: 'The wealthy neighbourhood had big houses.' },
          { word: 'noisy', def: 'Full of sound.', example: 'The construction site was noisy.' }
        ]
      },
      {
        sentence: 'Property prices in major cities have ___ in recent years.',
        options: [
          { word: 'soared', correct: true, def: 'Risen very quickly.', example: 'Fuel prices soared after the war.' },
          { word: 'vanished', def: 'Disappeared completely.', example: 'The old market vanished.' },
          { word: 'apologised', def: 'Said sorry.', example: 'He apologised again.' },
          { word: 'hesitated', def: 'Paused in uncertainty.', example: 'She hesitated before replying.' }
        ]
      },
      {
        sentence: 'Smart city technology promises to ___ daily life for residents.',
        options: [
          { word: 'streamline', correct: true, def: 'Make more efficient and simple.', example: 'The new system streamlined our workflow.' },
          { word: 'obstruct', def: 'Block or get in the way of.', example: 'A truck obstructed the road.' },
          { word: 'forgive', def: 'Stop feeling angry about.', example: 'She forgave his rudeness.' },
          { word: 'memorise', def: 'Learn by heart.', example: 'Actors memorise their lines.' }
        ]
      }
    ]
  },
  {
    id: 'science', title: 'Science & Research',
    questions: [
      {
        sentence: 'Scientists ___ experiments to test their ideas.',
        options: [
          { word: 'conduct', correct: true, def: 'Organise and carry out.', example: 'They conducted a survey of 500 students.' },
          { word: 'celebrate', def: 'Mark with joy.', example: 'We celebrated her award.' },
          { word: 'forget', def: 'Fail to remember.', example: 'Don’t forget your keys.' },
          { word: 'advertise', def: 'Publicly promote.', example: 'The shop advertised a sale.' }
        ]
      },
      {
        sentence: 'The research ___ many useful findings about human behaviour.',
        options: [
          { word: 'revealed', correct: true, def: 'Made something known.', example: 'The study revealed surprising results.' },
          { word: 'hid', def: 'Put out of sight.', example: 'She hid the gift.' },
          { word: 'apologised', def: 'Said sorry.', example: 'He apologised sincerely.' },
          { word: 'translated', def: 'Changed into another language.', example: 'The paper was translated into English.' }
        ]
      },
      {
        sentence: 'Her theory was supported by strong ___.',
        options: [
          { word: 'evidence', correct: true, def: 'Facts that support a conclusion.', example: 'There’s clear evidence of climate change.' },
          { word: 'apology', def: 'An expression of regret.', example: 'His apology was accepted.' },
          { word: 'weather', def: 'Atmospheric conditions.', example: 'The weather was bad.' },
          { word: 'furniture', def: 'Movable items in a room.', example: 'Buy new furniture.' }
        ]
      },
      {
        sentence: 'Scientists are trying to ___ the causes of this disease.',
        options: [
          { word: 'determine', correct: true, def: 'Find out definitely by investigation.', example: 'We need to determine the cost.' },
          { word: 'celebrate', def: 'Mark with joy.', example: 'We celebrated the news.' },
          { word: 'forgive', def: 'Stop feeling angry.', example: 'He forgave her easily.' },
          { word: 'memorise', def: 'Learn by heart.', example: 'She memorised the poem.' }
        ]
      },
      {
        sentence: 'The experiment’s results are ___ with previous findings.',
        options: [
          { word: 'consistent', correct: true, def: 'In agreement; not changing or contradicting.', example: 'Her work is consistent, high quality.' },
          { word: 'distant', def: 'Far away.', example: 'A distant star was visible.' },
          { word: 'fictional', def: 'Made up; from a story.', example: 'The story is fictional.' },
          { word: 'random', def: 'Without pattern.', example: 'The sequence was random.' }
        ]
      },
      {
        sentence: 'A ___ study of 10,000 patients supported the new treatment.',
        options: [
          { word: 'rigorous', correct: true, def: 'Extremely thorough and careful.', example: 'They did a rigorous safety check.' },
          { word: 'careless', def: 'Not paying enough attention.', example: 'A careless error cost him the match.' },
          { word: 'shallow', def: 'Not deep, literally or in thought.', example: 'The pool was shallow.' },
          { word: 'random', def: 'Without pattern.', example: 'She chose a random book.' }
        ]
      },
      {
        sentence: 'Peer review helps to ___ the credibility of scientific papers.',
        options: [
          { word: 'bolster', correct: true, def: 'Support or strengthen.', example: 'Good data bolsters any argument.' },
          { word: 'obstruct', def: 'Block or get in the way.', example: 'Fallen trees obstructed the path.' },
          { word: 'advertise', def: 'Publicly promote.', example: 'She advertised her guitar for sale.' },
          { word: 'forgive', def: 'Stop feeling angry about.', example: 'She forgave the mistake.' }
        ]
      }
    ]
  }
];
