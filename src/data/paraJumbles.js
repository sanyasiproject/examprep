export const theory = [
  {
    title: "What are Para Jumbles?",
    content:
      "Para Jumbles (also called Sentence Rearrangement or Jumbled Paragraphs) are questions where a set of sentences forming a coherent paragraph are presented in a jumbled order. Your task is to rearrange them into the correct logical sequence. These questions test your ability to understand the flow of ideas, identify logical connections between sentences, and reconstruct a meaningful paragraph. Para Jumbles are a staple in competitive exams such as SSC CGL, Bank PO, IBPS, CAT, and other aptitude tests. Typically, four sentences labeled P, Q, R, and S are given, and you must determine the correct order. The key to solving them lies in recognizing thematic links, chronological sequences, cause-effect relationships, and grammatical clues like pronouns and conjunctions.",
  },
  {
    title: "Identifying Opening and Closing Sentences",
    content:
      "The opening sentence of a paragraph usually introduces the main topic or subject without referring back to any prior context. It does not begin with pronouns like 'He', 'She', 'They', 'It', or 'This' unless the antecedent is clear within the sentence itself. Look for sentences that set the scene, define a concept, or introduce a person, place, or idea for the first time. The closing sentence typically summarizes, concludes, or provides the final outcome. It may contain concluding phrases like 'thus', 'therefore', 'hence', 'in conclusion', or 'as a result'. By identifying the opening and closing sentences first, you can significantly narrow down the possible arrangements. Practice tip: Eliminate sentences that clearly cannot start a paragraph (those with backward-pointing pronouns or connectors like 'however', 'moreover', 'furthermore') to quickly identify the opener.",
  },
  {
    title: "Transition Words and Connectors",
    content:
      "Transition words and connectors are the glue that holds sentences together in a paragraph. They signal the relationship between ideas and are invaluable clues for solving Para Jumbles. Additive connectors (moreover, furthermore, additionally, also, besides) indicate that the next sentence adds information to the previous one. Contrasting connectors (however, nevertheless, on the other hand, but, yet, although) signal a shift or opposition. Cause-effect connectors (therefore, consequently, as a result, hence, thus, so) show that one idea leads to another. Sequential connectors (firstly, then, next, subsequently, finally, eventually) indicate chronological or logical order. Illustrative connectors (for example, for instance, such as, to illustrate) signal that an example follows a general statement. Recognizing these connectors helps you link sentences that logically follow each other.",
  },
  {
    title: "Pronoun References and Noun-Pronoun Links",
    content:
      "Pronouns replace nouns and always refer back to a previously mentioned noun (antecedent). This creates a natural ordering: the sentence introducing a noun must come before sentences using pronouns referring to it. If sentence P mentions 'Mahatma Gandhi' and sentence R says 'He led the Salt March', then P must come before R. Similarly, demonstrative pronouns like 'this', 'that', 'these', 'those' point to something already mentioned. Articles also provide clues: 'a' or 'an' introduces something new, while 'the' refers to something already mentioned or commonly known. Watch for possessive pronouns (his, her, their, its) and relative pronouns (who, which, that) as they create dependencies between sentences. By mapping out these noun-pronoun relationships, you can establish mandatory pairs or sequences of sentences that must appear in a specific order.",
  },
  {
    title: "Strategies for Solving Para Jumbles",
    content:
      "Strategy 1: Find Mandatory Pairs - Look for two sentences that must go together based on pronouns, connectors, or direct logical links. This immediately constrains the possible arrangements. Strategy 2: Identify the Opening Sentence - The opener introduces the topic without backward references. Eliminate sentences starting with connectors or pronouns. Strategy 3: Identify the Closing Sentence - Look for concluding words or a sentence that wraps up the discussion. Strategy 4: Use Elimination - In MCQ format, once you identify even one fixed relationship (e.g., P comes before R), eliminate options that violate it. Strategy 5: Follow the Logical Flow - Determine whether the passage follows chronological order, cause-effect, general-to-specific, or problem-solution structure. Strategy 6: Read the Final Arrangement - Always read your chosen sequence as a complete paragraph to verify it makes sense. If it feels disjointed at any point, reconsider. Time Management: In exams, spend no more than 90 seconds per question. If stuck, use elimination to make an educated guess rather than leaving it blank.",
  },
];

export const formulas = [
  {
    title: "Opening Sentence Identification",
    formula: "No backward reference + Introduces topic = Opening sentence",
    description:
      "A sentence that introduces a new topic, person, or concept without using pronouns or connectors that refer to prior context is likely the opening sentence. Look for proper nouns, definitions, or broad statements.",
  },
  {
    title: "Closing Sentence Identification",
    formula: "Concluding words (thus, hence, therefore, finally) + Summary/Outcome = Closing sentence",
    description:
      "The closing sentence wraps up the paragraph. It often contains concluding connectors and presents the final outcome, result, or summary of the discussion.",
  },
  {
    title: "Pronoun-Antecedent Rule",
    formula: "Noun introduced in Sentence A + Pronoun referring to it in Sentence B => A comes before B",
    description:
      "If a sentence uses a pronoun (he, she, it, they, this, that), the sentence introducing the corresponding noun must appear earlier. This creates a mandatory order between the two sentences.",
  },
  {
    title: "Connector Chaining",
    formula: "General statement + 'For example/For instance' + Specific example => Statement before Example",
    description:
      "When a sentence contains an illustrative connector, it must follow the sentence making the general claim. The example always comes after the point it illustrates.",
  },
  {
    title: "Contrast Pairing",
    formula: "Statement + 'However/But/Nevertheless' + Opposing view => Statement before Contrast",
    description:
      "A sentence beginning with a contrast connector must follow the sentence it contrasts with. Identify the original claim first, then place the contrasting sentence immediately after.",
  },
  {
    title: "Cause-Effect Sequencing",
    formula: "Cause + 'Therefore/Consequently/As a result' + Effect => Cause before Effect",
    description:
      "When sentences have a cause-effect relationship, the cause must precede the effect. Look for causal connectors to identify which sentence presents the result.",
  },
  {
    title: "Chronological Order",
    formula: "Earlier event + Later event + Time markers (then, next, subsequently, finally) => Time sequence",
    description:
      "When a passage describes events over time, arrange sentences in chronological order. Time markers and dates help establish the correct sequence.",
  },
  {
    title: "Definite Article Rule",
    formula: "'A/An' (first mention) comes before 'The' (subsequent mention) for the same noun",
    description:
      "The indefinite article 'a' or 'an' introduces a noun for the first time, while 'the' refers to an already-mentioned noun. The sentence with 'a/an' must precede the sentence with 'the' for the same noun.",
  },
  {
    title: "Mandatory Pair Technique",
    formula: "If A must come immediately before B, eliminate all options where A and B are not adjacent in that order",
    description:
      "Identify two sentences that form an inseparable pair based on strong logical, grammatical, or thematic links. Use this pair to eliminate incorrect answer choices quickly.",
  },
  {
    title: "Elimination Strategy",
    formula: "If A must come before B, eliminate all options where B precedes A",
    description:
      "Once you establish any fixed relationship between sentences, systematically eliminate answer choices that violate that relationship. Even one confirmed relationship can eliminate 2-3 options.",
  },
  {
    title: "General-to-Specific Flow",
    formula: "Broad concept/definition + Specific details/examples + Application/Conclusion",
    description:
      "Many paragraphs follow a general-to-specific structure. The opening introduces a broad concept, middle sentences provide details and examples, and the closing applies or summarizes.",
  },
  {
    title: "Problem-Solution Structure",
    formula: "Problem statement + Explanation of problem + Solution + Result of solution",
    description:
      "Some paragraphs present a problem and its solution. First comes the problem, then elaboration on why it matters, followed by the solution, and finally the outcome or impact.",
  },
];

export const sampleQuestions = [
  {
    id: 1,
    question:
      'Arrange the following sentences in the correct order:\n\nP. He started his career as a clerk in a small firm.\nQ. Ramesh was born in a small village in Bihar.\nR. Through hard work and determination, he rose to become the CEO of a multinational company.\nS. His parents were farmers who valued education deeply.\n\nThe correct order is:',
    solution:
      "The correct order is QSPR. Q introduces Ramesh and his birthplace (opening - introduces the subject). S follows naturally as it talks about 'his parents', referring back to Ramesh. P continues the chronological narrative about his career beginning. R concludes with the outcome of his journey, using 'Through hard work' to summarize. The passage follows a chronological structure: birth -> family -> career start -> career success.",
  },
  {
    id: 2,
    question:
      'Arrange the following sentences in the correct order:\n\nP. However, excessive use of social media has been linked to anxiety and depression.\nQ. Social media platforms have transformed the way people communicate.\nR. Therefore, experts recommend limiting screen time and taking regular breaks.\nS. Studies show that people spend an average of two hours daily on these platforms.\n\nThe correct order is:',
    solution:
      "The correct order is QSPR. Q is the opening sentence as it introduces the topic (social media platforms) without any backward reference. S follows with 'these platforms' referring to the social media platforms mentioned in Q. P introduces a contrasting point with 'However', presenting the negative effects. R concludes with 'Therefore', giving a recommendation based on the problem stated in P. The structure is: Introduction -> Detail -> Problem -> Solution.",
  },
  {
    id: 3,
    question:
      'Arrange the following sentences in the correct order:\n\nP. This process releases oxygen into the atmosphere.\nQ. Plants absorb carbon dioxide from the air through tiny pores called stomata.\nR. The oxygen produced is essential for the survival of most living organisms.\nS. Using sunlight as energy, they convert carbon dioxide and water into glucose.\n\nThe correct order is:',
    solution:
      "The correct order is QSPR. Q opens by introducing the subject (plants) and the first step of photosynthesis. S continues with 'they' referring to plants, describing the next step. P follows with 'This process' referring to the conversion described in S. R concludes by explaining the significance of the oxygen mentioned in P. The passage follows the logical sequence of the photosynthesis process from input to output to importance.",
  },
  {
    id: 4,
    question:
      'Arrange the following sentences in the correct order:\n\nP. The committee submitted its report after six months of extensive research.\nQ. The government appointed a committee to investigate the causes of river pollution.\nR. Based on the recommendations, new environmental regulations were implemented.\nS. The report identified industrial waste and untreated sewage as the primary pollutants.\n\nThe correct order is:',
    solution:
      "The correct order is QPSR. Q is the opening sentence as it introduces the committee and the investigation (the starting event). P follows chronologically with 'The committee' referring to the one appointed in Q, describing what happened next. S continues with 'The report' referring to the report mentioned in P, detailing its findings. R concludes with 'Based on the recommendations' referring to the report's content in S, describing the final action taken. The structure follows chronological order: appointment -> report submission -> findings -> action.",
  },
  {
    id: 5,
    question:
      'Arrange the following sentences in the correct order:\n\nP. For instance, Finland consistently ranks among the top countries in educational outcomes.\nQ. Many countries are now re-evaluating their education systems.\nR. They are looking at successful models from around the world for inspiration.\nS. Finland attributes its success to well-trained teachers and a student-centered approach.\n\nThe correct order is:',
    solution:
      "The correct order is QRPS. Q is the opening sentence, introducing the broad topic of countries re-evaluating education. R follows with 'They' referring to 'Many countries' in Q, explaining what they are doing. P provides a specific example with 'For instance', illustrating the successful models mentioned in R. S continues by elaborating on Finland's success mentioned in P, using 'Finland' as a link. The structure is: General statement -> Elaboration -> Example -> Detail of example.",
  },
];

export const easyMcqQuestions = [
  {
    id: 1,
    question:
      "Arrange the following sentences in the correct order:\n\nP. He was known for his wisdom and kindness.\nQ. Once upon a time, there lived a king in a prosperous kingdom.\nR. The people of the kingdom loved and respected him.\nS. Under his rule, the kingdom flourished and prospered.\n\nThe correct order is:",
    options: ["QPSR", "PQRS", "QRPS", "RSPQ"],
    correct: 0,
    explanation:
      "Q introduces the king (opening). P describes his qualities with 'He' referring to the king. S describes the result of his rule. R concludes with the people's reaction. Flow: Introduction -> Qualities -> Result -> People's response.",
    difficulty: "Easy",
  },
  {
    id: 2,
    question:
      "Arrange the following sentences in the correct order:\n\nP. She decided to adopt a stray dog from the shelter.\nQ. Meera had always loved animals since childhood.\nR. The dog quickly became her best companion.\nS. Her parents encouraged her compassion for all living creatures.\n\nThe correct order is:",
    options: ["PRSQ", "QSPR", "SPRQ", "RQPS"],
    correct: 1,
    explanation:
      "Q introduces Meera and her love for animals (opening). S follows with 'Her parents' referring to Meera's parents. P describes her action of adopting a dog. R concludes with the outcome. Flow: Background -> Family influence -> Action -> Result.",
    difficulty: "Easy",
  },
  {
    id: 3,
    question:
      "Arrange the following sentences in the correct order:\n\nP. It is the tallest mountain in the world, standing at 8,848 meters.\nQ. Mount Everest is located in the Himalayas on the border of Nepal and Tibet.\nR. Every year, hundreds of climbers attempt to reach its summit.\nS. However, the climb is extremely dangerous and many have lost their lives.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QPRS", "SQRP"],
    correct: 2,
    explanation:
      "Q introduces Mount Everest (opening with proper noun). P follows with 'It' referring to Mount Everest. R adds information about climbers. S provides a contrast with 'However'. Flow: Introduction -> Description -> Activity -> Danger.",
    difficulty: "Easy",
  },
  {
    id: 4,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Water is essential for all forms of life on Earth.\nQ. Therefore, conserving water should be a priority for everyone.\nR. Despite this, millions of people lack access to clean drinking water.\nS. It covers about 71 percent of the Earth's surface.\n\nThe correct order is:",
    options: ["SPRQ", "RPQS", "QPSR", "PSRQ"],
    correct: 3,
    explanation:
      "P introduces the topic of water (opening). S provides a fact about water with 'It' referring to water. R introduces a problem with 'Despite this'. Q concludes with 'Therefore', giving a recommendation. Flow: Importance -> Fact -> Problem -> Solution.",
    difficulty: "Easy",
  },
  {
    id: 5,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Indian Constitution was adopted on 26th November 1949.\nQ. Dr. B.R. Ambedkar is regarded as the father of the Indian Constitution.\nR. He chaired the drafting committee that prepared the document.\nS. It came into effect on 26th January 1950, which we celebrate as Republic Day.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SPQR"],
    correct: 0,
    explanation:
      "Q introduces Dr. Ambedkar and the Constitution (opening). R follows with 'He' referring to Ambedkar. P gives the adoption date of the Constitution mentioned in R. S concludes with 'It' referring to the Constitution, giving the effective date. Flow: Person -> Role -> Adoption -> Implementation.",
    difficulty: "Easy",
  },
  {
    id: 6,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These rays can cause skin cancer and other health problems.\nQ. The ozone layer protects the Earth from harmful ultraviolet rays.\nR. Scientists discovered a hole in the ozone layer over Antarctica.\nS. This discovery led to international agreements to ban harmful chemicals.\n\nThe correct order is:",
    options: ["RSPQ", "QPRS", "PQSR", "SRQP"],
    correct: 1,
    explanation:
      "Q introduces the ozone layer (opening). P continues with 'These rays' referring to ultraviolet rays in Q. R adds new information about the discovery. S concludes with 'This discovery' referring to R. Flow: Function -> Danger -> Discovery -> Response.",
    difficulty: "Easy",
  },
  {
    id: 7,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Taj Mahal was built by Mughal Emperor Shah Jahan.\nQ. It is considered one of the Seven Wonders of the World.\nR. He built it in memory of his beloved wife Mumtaz Mahal.\nS. The construction took approximately 22 years to complete.\n\nThe correct order is:",
    options: ["QPRS", "SPQR", "PRSQ", "RSPQ"],
    correct: 2,
    explanation:
      "P introduces the Taj Mahal and Shah Jahan (opening). R follows with 'He' referring to Shah Jahan and 'it' to the Taj Mahal. S continues about the construction. Q concludes with its status as a wonder. Flow: Builder -> Purpose -> Duration -> Recognition.",
    difficulty: "Easy",
  },
  {
    id: 8,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Regular exercise helps maintain a healthy body weight.\nQ. A healthy lifestyle involves both proper diet and regular exercise.\nR. Additionally, it reduces the risk of chronic diseases like diabetes.\nS. A balanced diet provides the necessary nutrients for the body to function.\n\nThe correct order is:",
    options: ["PRQS", "RPQS", "SQPR", "QSPR"],
    correct: 3,
    explanation:
      "Q introduces the topic of healthy lifestyle (opening - broad statement). S elaborates on diet mentioned in Q. P elaborates on exercise mentioned in Q. R adds to exercise benefits with 'Additionally' and 'it' referring to exercise. Flow: General -> Diet detail -> Exercise detail -> More exercise benefits.",
    difficulty: "Easy",
  },
  {
    id: 9,
    question:
      "Arrange the following sentences in the correct order:\n\nP. They use echolocation to navigate and find food in the dark.\nQ. Bats are the only mammals capable of sustained flight.\nR. This ability makes them excellent hunters of insects at night.\nS. Despite their reputation, most bat species are harmless to humans.\n\nThe correct order is:",
    options: ["QPRS", "PRSQ", "SQRP", "RSPQ"],
    correct: 0,
    explanation:
      "Q introduces bats with a defining characteristic (opening). P follows with 'They' referring to bats. R continues with 'This ability' referring to echolocation in P. S concludes with a broader perspective. Flow: Introduction -> Ability -> Benefit -> General fact.",
    difficulty: "Easy",
  },
  {
    id: 10,
    question:
      "Arrange the following sentences in the correct order:\n\nP. She won her first Nobel Prize in Physics in 1903.\nQ. Marie Curie was a pioneering physicist and chemist.\nR. Her groundbreaking research on radioactivity changed science forever.\nS. In 1911, she received a second Nobel Prize, this time in Chemistry.\n\nThe correct order is:",
    options: ["RPQS", "QRPS", "SPRQ", "PQSR"],
    correct: 1,
    explanation:
      "Q introduces Marie Curie (opening with proper noun). R follows with 'Her' referring to Curie. P gives a specific achievement chronologically. S continues chronologically with 'In 1911' and 'second'. Flow: Introduction -> Work -> First prize -> Second prize.",
    difficulty: "Easy",
  },
  {
    id: 11,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The library had thousands of books on every imaginable subject.\nQ. Rina loved visiting the old library in her neighborhood.\nR. She would spend hours reading stories of adventure and mystery.\nS. It had been built over a hundred years ago by a local philanthropist.\n\nThe correct order is:",
    options: ["PRQS", "RQPS", "QPSR", "SQRP"],
    correct: 2,
    explanation:
      "Q introduces Rina and the library (opening). P describes the library with details. S provides historical background with 'It' referring to the library. R concludes with Rina's activity using 'She'. Flow: Person + Place -> Description -> History -> Activity.",
    difficulty: "Easy",
  },
  {
    id: 12,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Farmers depend on the monsoon for irrigating their crops.\nQ. The Indian monsoon season typically begins in June.\nR. A delayed or weak monsoon can lead to drought and crop failure.\nS. It brings much-needed rainfall to the subcontinent.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "PQSR", "QSPR"],
    correct: 3,
    explanation:
      "Q introduces the monsoon season (opening). S follows with 'It' referring to the monsoon. P explains why the monsoon matters to farmers. R concludes with the consequence of a weak monsoon. Flow: Introduction -> Effect -> Dependence -> Risk.",
    difficulty: "Easy",
  },
  {
    id: 13,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The train was running late due to heavy fog.\nQ. Passengers grew increasingly impatient at the station.\nR. Finally, an announcement was made about the revised schedule.\nS. Many had been waiting for over two hours.\n\nThe correct order is:",
    options: ["PQSR", "QPRS", "SRPQ", "RSPQ"],
    correct: 0,
    explanation:
      "P introduces the situation (train late due to fog - opening). Q describes the passengers' reaction. S elaborates on the wait with 'Many' referring to passengers. R concludes with 'Finally', indicating the resolution. Flow: Problem -> Reaction -> Elaboration -> Resolution.",
    difficulty: "Easy",
  },
  {
    id: 14,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These festivals reflect the rich cultural heritage of the country.\nQ. India is a land of diverse festivals and celebrations.\nR. Diwali, Eid, Christmas, and Holi are celebrated with great enthusiasm.\nS. They bring people of different communities together.\n\nThe correct order is:",
    options: ["PSRQ", "QRPS", "RQSP", "SPQR"],
    correct: 1,
    explanation:
      "Q introduces India and its festivals (opening). R gives examples of festivals. P follows with 'These festivals' referring to those in R. S concludes with 'They' referring to festivals, describing their unifying role. Flow: General -> Examples -> Significance -> Social impact.",
    difficulty: "Easy",
  },
  {
    id: 15,
    question:
      "Arrange the following sentences in the correct order:\n\nP. After years of research, he finally found a cure for the disease.\nQ. Dr. Sharma devoted his life to medical research.\nR. His discovery saved millions of lives worldwide.\nS. He focused particularly on tropical diseases affecting developing countries.\n\nThe correct order is:",
    options: ["PRQS", "RPQS", "QSPR", "SPQR"],
    correct: 2,
    explanation:
      "Q introduces Dr. Sharma (opening). S follows with 'He' referring to Dr. Sharma, specifying his focus. P continues chronologically with 'After years of research'. R concludes with 'His discovery' referring to the cure in P. Flow: Introduction -> Focus area -> Achievement -> Impact.",
    difficulty: "Easy",
  },
  {
    id: 16,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The school organized an annual science fair every December.\nQ. Students displayed innovative projects on renewable energy and robotics.\nR. Winners received scholarships and certificates of achievement.\nS. A panel of experts from local universities judged the entries.\n\nThe correct order is:",
    options: ["QSRP", "SPRQ", "RQPS", "PQSR"],
    correct: 3,
    explanation:
      "P introduces the science fair (opening). Q describes what students did. S explains how entries were judged. R concludes with the outcome for winners. Flow: Event -> Participation -> Judging -> Results.",
    difficulty: "Easy",
  },
  {
    id: 17,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The river Ganges originates from the Gangotri glacier in the Himalayas.\nQ. It flows through several states before emptying into the Bay of Bengal.\nR. Millions of people depend on the Ganges for their daily water needs.\nS. However, pollution has become a serious threat to the river's ecosystem.\n\nThe correct order is:",
    options: ["PQRS", "QPSR", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the Ganges and its origin (opening). Q follows with 'It' referring to the Ganges, describing its course. R describes human dependence on the river. S provides a contrast with 'However', introducing the pollution problem. Flow: Origin -> Course -> Importance -> Problem.",
    difficulty: "Easy",
  },
  {
    id: 18,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The invention of the printing press revolutionized the spread of knowledge.\nQ. Before this, books were copied by hand, making them rare and expensive.\nR. Johannes Gutenberg developed the first movable-type printing press around 1440.\nS. This innovation made books affordable and accessible to the common people.\n\nThe correct order is:",
    options: ["QPRS", "RQPS", "PSRQ", "RPQS"],
    correct: 1,
    explanation:
      "R introduces Gutenberg and the printing press (opening - specific fact). Q provides background with 'Before this' referring to the invention. P describes the impact. S concludes with 'This innovation' referring to the printing press. Flow: Invention -> Prior situation -> Revolution -> Impact on people.",
    difficulty: "Easy",
  },
  {
    id: 19,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Honeybees play a crucial role in pollinating crops and flowers.\nQ. Without bees, many of the foods we eat would not exist.\nR. Unfortunately, bee populations have been declining due to pesticide use.\nS. Scientists are working to find ways to protect these vital insects.\n\nThe correct order is:",
    options: ["QRSP", "SRQP", "PQRS", "RSPQ"],
    correct: 2,
    explanation:
      "P introduces honeybees and their role (opening). Q elaborates on their importance. R introduces the problem with 'Unfortunately'. S concludes with the response to the problem. Flow: Role -> Importance -> Problem -> Solution effort.",
    difficulty: "Easy",
  },
  {
    id: 20,
    question:
      "Arrange the following sentences in the correct order:\n\nP. She trained rigorously for months before the competition.\nQ. Priya had always dreamed of winning a gold medal in athletics.\nR. Her dedication and hard work finally paid off at the national championship.\nS. Her coach believed she had the potential to become a champion.\n\nThe correct order is:",
    options: ["PRQS", "RPQS", "SPRQ", "QSPR"],
    correct: 3,
    explanation:
      "Q introduces Priya and her dream (opening). S follows with 'Her coach' referring to Priya's coach. P describes her preparation. R concludes with the outcome. Flow: Dream -> Coach's belief -> Training -> Achievement.",
    difficulty: "Easy",
  },
  {
    id: 21,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The ancient Egyptians built the pyramids as tombs for their pharaohs.\nQ. These structures have survived for over four thousand years.\nR. The Great Pyramid of Giza is the largest and most famous among them.\nS. Modern engineers still marvel at the precision of their construction.\n\nThe correct order is:",
    options: ["PQRS", "QRSP", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the pyramids (opening). Q follows with 'These structures' referring to the pyramids. R specifies the most famous one with 'among them'. S concludes with modern admiration. Flow: Purpose -> Durability -> Most famous -> Modern perspective.",
    difficulty: "Medium",
  },
  {
    id: 22,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This technology has the potential to revolutionize transportation.\nQ. Several companies are now testing self-driving cars on public roads.\nR. Autonomous vehicles use sensors and artificial intelligence to navigate.\nS. However, concerns about safety and regulation remain significant hurdles.\n\nThe correct order is:",
    options: ["QPRS", "RQPS", "PRSQ", "RPQS"],
    correct: 3,
    explanation:
      "R introduces autonomous vehicles and their technology (opening). P follows with 'This technology' referring to sensors and AI in R. Q provides current developments. S concludes with contrasting concerns using 'However'. Flow: Technology -> Potential -> Testing -> Concerns.",
    difficulty: "Medium",
  },
  {
    id: 23,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The company announced record profits for the third consecutive quarter.\nQ. Analysts attributed the success to the launch of their new product line.\nR. Despite this, the company's stock price fell after the announcement.\nS. Investors were concerned about increasing competition in the market.\n\nThe correct order is:",
    options: ["PQRS", "QPSR", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the main event - record profits (opening). Q explains the reason with 'the success' referring to profits. R introduces a surprising contrast with 'Despite this'. S explains the reason for the stock decline. Flow: News -> Explanation -> Contradiction -> Reason for contradiction.",
    difficulty: "Medium",
  },
  {
    id: 24,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Yoga has been practiced in India for thousands of years.\nQ. Today, it is popular worldwide as a form of exercise and stress relief.\nR. The practice combines physical postures, breathing techniques, and meditation.\nS. In recent decades, yoga has gained international recognition.\n\nThe correct order is:",
    options: ["QRSP", "PRSQ", "RQPS", "SQPR"],
    correct: 1,
    explanation:
      "P introduces yoga and its ancient origins (opening). R describes what yoga involves. S shows its spread internationally. Q concludes with its current global popularity using 'Today'. Flow: Origin -> Description -> Spread -> Current status.",
    difficulty: "Medium",
  },
  {
    id: 25,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The experiment yielded unexpected results that challenged existing theories.\nQ. A team of scientists conducted a groundbreaking experiment in particle physics.\nR. Their findings were published in a leading scientific journal.\nS. The scientific community debated the implications for months afterward.\n\nThe correct order is:",
    options: ["PRSQ", "RSPQ", "QPRS", "SQRP"],
    correct: 2,
    explanation:
      "Q introduces the scientists and their experiment (opening). P follows with the results of the experiment. R continues with 'Their findings' referring to the results. S concludes with the aftermath. Flow: Experiment -> Results -> Publication -> Debate.",
    difficulty: "Medium",
  },
  {
    id: 26,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Amazon rainforest is often called the lungs of the Earth.\nQ. It produces approximately 20 percent of the world's oxygen.\nR. Deforestation threatens to destroy large portions of this vital ecosystem.\nS. Conservation efforts are underway to protect the remaining forest areas.\n\nThe correct order is:",
    options: ["RSPQ", "SPRQ", "QPRS", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Amazon rainforest (opening). Q follows with 'It' referring to the rainforest. R introduces the threat. S concludes with conservation efforts. Flow: Introduction -> Importance -> Threat -> Response.",
    difficulty: "Medium",
  },
  {
    id: 27,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The government launched a nationwide digital literacy campaign.\nQ. Many rural areas in India still lack reliable internet connectivity.\nR. This initiative aims to bridge the digital divide between urban and rural India.\nS. Under the program, free computer training is provided to villagers.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SQPR"],
    correct: 0,
    explanation:
      "Q introduces the problem of lack of connectivity (opening). P follows with the government's response. R connects with 'This initiative' referring to the campaign. S provides details with 'Under the program'. Flow: Problem -> Initiative -> Aim -> Details.",
    difficulty: "Medium",
  },
  {
    id: 28,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These emissions trap heat in the atmosphere, causing global temperatures to rise.\nQ. Climate change is primarily caused by the emission of greenhouse gases.\nR. The consequences include rising sea levels, extreme weather events, and habitat loss.\nS. Reducing carbon emissions is essential to mitigate these effects.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SPQR"],
    correct: 1,
    explanation:
      "Q introduces climate change and greenhouse gases (opening). P explains the mechanism with 'These emissions'. R lists consequences. S concludes with the solution, using 'these effects'. Flow: Cause -> Mechanism -> Consequences -> Solution.",
    difficulty: "Medium",
  },
  {
    id: 29,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The telescope allowed astronomers to observe distant galaxies and nebulae.\nQ. Galileo Galilei improved the design of the telescope in the early 17th century.\nR. His observations provided evidence supporting the heliocentric model of the solar system.\nS. Before Galileo, the telescope was primarily used for maritime navigation.\n\nThe correct order is:",
    options: ["PRSQ", "RSPQ", "SQPR", "QRPS"],
    correct: 2,
    explanation:
      "S introduces the pre-Galileo use of telescopes (opening - sets historical context). Q follows with Galileo's improvement. P describes the capability with 'The telescope' now improved. R concludes with 'His observations' referring to Galileo's work. Flow: Before -> Innovation -> Capability -> Impact.",
    difficulty: "Medium",
  },
  {
    id: 30,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The novel tells the story of a young girl growing up in colonial India.\nQ. Arundhati Roy's debut novel 'The God of Small Things' won the Booker Prize in 1997.\nR. It explores themes of love, social hierarchy, and forbidden relationships.\nS. The book received both critical acclaim and commercial success worldwide.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "SPQR", "QPRS"],
    correct: 3,
    explanation:
      "Q introduces the novel and the author (opening). P describes the plot with 'The novel'. R adds themes with 'It' referring to the novel. S concludes with its reception. Flow: Introduction -> Plot -> Themes -> Reception.",
    difficulty: "Medium",
  },
  {
    id: 31,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Plastic pollution has become one of the most pressing environmental issues.\nQ. Single-use plastics like bags and bottles are major contributors to this problem.\nR. Many countries have started banning single-use plastics to address the crisis.\nS. These items take hundreds of years to decompose in landfills.\n\nThe correct order is:",
    options: ["PQSR", "QSRP", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces plastic pollution (opening). Q specifies the contributors with 'this problem' referring to pollution. S elaborates on the items mentioned in Q with 'These items'. R concludes with the response. Flow: Problem -> Contributors -> Why they're bad -> Solution.",
    difficulty: "Medium",
  },
  {
    id: 32,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The festival of Navratri is celebrated over nine nights across India.\nQ. On the tenth day, Dussehra is celebrated to mark the victory of good over evil.\nR. Each night is dedicated to a different form of the goddess Durga.\nS. Devotees fast, pray, and perform traditional dances like Garba and Dandiya.\n\nThe correct order is:",
    options: ["QRPS", "PRSQ", "RSPQ", "SQPR"],
    correct: 1,
    explanation:
      "P introduces Navratri (opening). R follows with 'Each night' referring to the nine nights. S describes devotees' activities during the festival. Q concludes with 'the tenth day', following chronologically after nine nights. Flow: Introduction -> Nightly dedication -> Activities -> Culmination.",
    difficulty: "Medium",
  },
  {
    id: 33,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Artificial intelligence is transforming industries across the globe.\nQ. In healthcare, AI is being used to diagnose diseases more accurately.\nR. However, ethical concerns about AI decision-making continue to grow.\nS. The technology is also revolutionizing finance, education, and manufacturing.\n\nThe correct order is:",
    options: ["RSPQ", "SPRQ", "PQSR", "QPRS"],
    correct: 2,
    explanation:
      "P introduces AI's global impact (opening). Q gives a specific example in healthcare. S adds more industries with 'also'. R concludes with a contrast using 'However'. Flow: General impact -> Specific example -> More examples -> Concerns.",
    difficulty: "Medium",
  },
  {
    id: 34,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The discovery of penicillin by Alexander Fleming in 1928 was a turning point in medicine.\nQ. Before antibiotics, even minor infections could be fatal.\nR. Fleming noticed that a mold called Penicillium killed bacteria in a petri dish.\nS. This accidental discovery led to the development of life-saving antibiotics.\n\nThe correct order is:",
    options: ["QPRS", "PRSQ", "RSPQ", "QPRS"],
    correct: 0,
    explanation:
      "Q sets the historical context about pre-antibiotic era (opening). P introduces Fleming's discovery. R describes how the discovery happened. S concludes with 'This accidental discovery' referring to R. Flow: Context -> Discovery -> How -> Impact.",
    difficulty: "Medium",
  },
  {
    id: 35,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The city of Jaipur is known as the Pink City due to the color of its buildings.\nQ. Maharaja Ram Singh ordered the entire city painted pink in 1876.\nR. He did this to welcome Prince Albert during his visit to India.\nS. Since then, maintaining the pink color has become a tradition and a law.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PQRS", "SQPR"],
    correct: 2,
    explanation:
      "P introduces Jaipur and its nickname (opening). Q explains the origin. R follows with 'He' referring to Maharaja Ram Singh, explaining the reason. S concludes with 'Since then'. Flow: Introduction -> Historical event -> Reason -> Continuation.",
    difficulty: "Medium",
  },
  {
    id: 36,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Elephants are known for their exceptional memory and intelligence.\nQ. They live in close-knit family groups led by a matriarch.\nR. The matriarch uses her experience to guide the herd to water and food.\nS. Sadly, poaching and habitat loss threaten elephant populations worldwide.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces elephants and their traits (opening). Q describes their social structure with 'They'. R elaborates on the matriarch mentioned in Q. S concludes with threats they face. Flow: Traits -> Social structure -> Leadership -> Threats.",
    difficulty: "Medium",
  },
  {
    id: 37,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The internet was originally developed as a military communication network.\nQ. It was created by the U.S. Department of Defense in the late 1960s.\nR. By the 1990s, the World Wide Web made the internet accessible to everyone.\nS. Today, the internet connects billions of people and devices worldwide.\n\nThe correct order is:",
    options: ["QPRS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the internet's origin (opening). Q provides details with 'It' referring to the internet. R shows its evolution to public use. S concludes with its current status using 'Today'. Flow: Origin -> Details -> Evolution -> Present.",
    difficulty: "Medium",
  },
  {
    id: 38,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Solar energy is one of the fastest-growing renewable energy sources.\nQ. The cost of solar panels has decreased significantly over the past decade.\nR. This reduction in cost has made solar energy accessible to more households.\nS. Governments worldwide are offering subsidies to encourage solar adoption.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces solar energy (opening). Q provides information about cost. R follows with 'This reduction' referring to the cost decrease in Q. S concludes with government action. Flow: Introduction -> Cost trend -> Impact of cost reduction -> Government response.",
    difficulty: "Medium",
  },
  {
    id: 39,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Shakespeare wrote approximately 37 plays during his career.\nQ. William Shakespeare is widely regarded as the greatest writer in the English language.\nR. His works include tragedies like Hamlet and Macbeth, and comedies like A Midsummer Night's Dream.\nS. These plays continue to be performed and studied around the world today.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "SPQR", "QPRS"],
    correct: 3,
    explanation:
      "Q introduces Shakespeare (opening with proper noun). P provides a fact about his works. R gives examples with 'His works'. S concludes with 'These plays' referring to the works. Flow: Introduction -> Output -> Examples -> Legacy.",
    difficulty: "Medium",
  },
  {
    id: 40,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Mars rover Curiosity landed on the Red Planet in August 2012.\nQ. Since then, it has been exploring the Martian surface and collecting data.\nR. One of its key discoveries was evidence of ancient water on Mars.\nS. These findings have strengthened the case for the possibility of past life on Mars.\n\nThe correct order is:",
    options: ["PQRS", "QRSP", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the Mars rover and its landing (opening). Q follows with 'Since then' and 'it' referring to Curiosity. R describes a discovery with 'its' referring to the rover. S concludes with 'These findings'. Flow: Landing -> Exploration -> Discovery -> Implication.",
    difficulty: "Medium",
  },
  {
    id: 41,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The endangered Bengal tiger is native to the Indian subcontinent.\nQ. Project Tiger was launched in 1973 to protect this magnificent animal.\nR. Thanks to conservation efforts, tiger numbers have slowly increased.\nS. However, habitat fragmentation continues to pose a serious threat.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "P introduces the Bengal tiger (opening). Q describes the conservation initiative. R shows the positive result. S contrasts with 'However', noting remaining challenges. Flow: Subject -> Conservation effort -> Progress -> Ongoing threat.",
    difficulty: "Medium",
  },
  {
    id: 42,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Electric vehicles produce zero direct emissions, making them environmentally friendly.\nQ. The automotive industry is undergoing a major transformation.\nR. Major manufacturers are investing billions in electric vehicle technology.\nS. However, the lack of charging infrastructure remains a significant challenge.\n\nThe correct order is:",
    options: ["PRSQ", "SPRQ", "QRPS", "RQPS"],
    correct: 2,
    explanation:
      "Q introduces the transformation in the automotive industry (opening). R specifies investments in EVs. P explains the environmental benefit. S contrasts with 'However', noting the challenge. Flow: Industry change -> Investment -> Benefit -> Challenge.",
    difficulty: "Medium",
  },
  {
    id: 43,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Great Wall of China stretches over 13,000 miles across northern China.\nQ. It was built over many centuries by various Chinese dynasties.\nR. The primary purpose was to protect Chinese states from invasions by northern nomads.\nS. Today, it is a UNESCO World Heritage Site and one of the most visited tourist attractions.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Great Wall (opening). Q provides construction history with 'It'. R explains the purpose. S concludes with its current status using 'Today'. Flow: Introduction -> History -> Purpose -> Present status.",
    difficulty: "Medium",
  },
  {
    id: 44,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Gandhi's philosophy of nonviolent resistance inspired civil rights movements worldwide.\nQ. Mahatma Gandhi led India's struggle for independence from British rule.\nR. He organized several mass movements including the Salt March and Quit India Movement.\nS. His legacy continues to influence leaders and activists to this day.\n\nThe correct order is:",
    options: ["QRPS", "PRSQ", "RSPQ", "SQRP"],
    correct: 0,
    explanation:
      "Q introduces Gandhi and his role (opening). R follows with 'He' referring to Gandhi, describing specific movements. P broadens to his global influence. S concludes with his lasting legacy. Flow: Introduction -> Actions -> Influence -> Legacy.",
    difficulty: "Medium",
  },
  {
    id: 45,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The human brain contains approximately 86 billion neurons.\nQ. These neurons communicate through electrical and chemical signals.\nR. Neuroscience has made remarkable progress in understanding brain function.\nS. Despite these advances, much about the brain remains a mystery.\n\nThe correct order is:",
    options: ["QRSP", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the brain and neurons (opening). Q follows with 'These neurons'. R describes scientific progress. S concludes with 'Despite these advances', contrasting the progress. Flow: Brain facts -> How neurons work -> Scientific progress -> Remaining mystery.",
    difficulty: "Medium",
  },
  {
    id: 46,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The rapid growth of e-commerce has transformed retail shopping.\nQ. Consumers can now purchase products from anywhere in the world with a few clicks.\nR. This convenience has led to the decline of many traditional brick-and-mortar stores.\nS. Nevertheless, some shoppers still prefer the experience of in-store browsing.\n\nThe correct order is:",
    options: ["RSPQ", "SPRQ", "PQRS", "QPRS"],
    correct: 2,
    explanation:
      "P introduces the transformation of retail (opening). Q describes the consumer experience. R follows with 'This convenience' referring to online shopping ease. S contrasts with 'Nevertheless'. Flow: Transformation -> How it works -> Consequence -> Counterpoint.",
    difficulty: "Medium",
  },
  {
    id: 47,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Indian Space Research Organisation was founded in 1969.\nQ. ISRO has achieved remarkable milestones in space exploration.\nR. Its Chandrayaan and Mangalyaan missions gained international recognition.\nS. The Mars Orbiter Mission made India the first Asian country to reach Mars orbit.\n\nThe correct order is:",
    options: ["PQRS", "QPRS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces ISRO and its founding (opening). Q describes its achievements. R specifies missions with 'Its' referring to ISRO. S provides a specific detail about the Mars mission. Flow: Founding -> Achievements -> Specific missions -> Highlight.",
    difficulty: "Medium",
  },
  {
    id: 48,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Reading regularly improves vocabulary, comprehension, and critical thinking skills.\nQ. Books have been a primary source of knowledge for centuries.\nR. In the digital age, e-books and audiobooks have made reading more accessible.\nS. Regardless of the format, the benefits of reading remain invaluable.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "SPRQ", "QPRS"],
    correct: 3,
    explanation:
      "Q introduces books as a knowledge source (opening). P describes the benefits of reading. R introduces modern formats. S concludes with 'Regardless of the format', tying everything together. Flow: General -> Benefits -> Modern evolution -> Conclusion.",
    difficulty: "Medium",
  },
  {
    id: 49,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The city of Varanasi is one of the oldest continuously inhabited cities in the world.\nQ. It sits on the banks of the sacred river Ganges.\nR. Thousands of pilgrims visit the city daily to perform rituals and bathe in the river.\nS. The city's ghats, temples, and narrow lanes give it a unique and timeless character.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces Varanasi (opening). Q describes its location with 'It'. R describes pilgrim activity. S concludes with the city's character. Flow: Introduction -> Location -> Activity -> Atmosphere.",
    difficulty: "Medium",
  },
  {
    id: 50,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The discovery of DNA's double helix structure was a landmark in biology.\nQ. James Watson and Francis Crick published their findings in 1953.\nR. Their work was based partly on X-ray diffraction images taken by Rosalind Franklin.\nS. This discovery opened the door to modern genetics and biotechnology.\n\nThe correct order is:",
    options: ["QPRS", "PQRS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "P introduces the discovery (opening). Q provides the scientists and date. R adds detail with 'Their work'. S concludes with 'This discovery' and its impact. Flow: Discovery -> Who and when -> How -> Impact.",
    difficulty: "Medium",
  },
  {
    id: 51,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The global population is expected to reach 10 billion by 2050.\nQ. This rapid growth poses challenges for food security and resource management.\nR. Innovations in agriculture and technology will be crucial to meeting these challenges.\nS. Sustainable development practices must be adopted to ensure a livable future.\n\nThe correct order is:",
    options: ["PQRS", "QRSP", "RSPQ", "SQPR"],
    correct: 0,
    explanation:
      "P introduces the population projection (opening). Q follows with 'This rapid growth' referring to the projection. R describes the response needed with 'these challenges'. S concludes with a broader call to action. Flow: Projection -> Challenges -> Solutions -> Sustainability.",
    difficulty: "Medium",
  },
  {
    id: 52,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Hubble Space Telescope has provided stunning images of the universe.\nQ. It was launched into orbit by NASA in April 1990.\nR. Despite initial technical problems, the telescope was repaired by astronauts in 1993.\nS. Since the repair, Hubble has made countless discoveries about galaxies, stars, and planets.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "P introduces the Hubble Telescope (opening). Q gives launch details with 'It'. R mentions the repair. S follows with 'Since the repair'. Flow: Introduction -> Launch -> Problem and repair -> Achievements.",
    difficulty: "Medium",
  },
  {
    id: 53,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Coffee is the second most traded commodity in the world after crude oil.\nQ. The beverage originated in Ethiopia, where legend says a goat herder discovered it.\nR. From Ethiopia, coffee spread to the Arab world and eventually to Europe.\nS. Today, Brazil is the world's largest producer of coffee beans.\n\nThe correct order is:",
    options: ["PRSQ", "RSPQ", "QRPS", "SPRQ"],
    correct: 2,
    explanation:
      "Q introduces coffee's origin (opening). R follows with 'From Ethiopia', continuing the geographical spread. P provides a current trade fact. S concludes with 'Today' and the largest producer. Flow: Origin -> Spread -> Global importance -> Current leader.",
    difficulty: "Medium",
  },
  {
    id: 54,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Indian Railways is one of the largest railway networks in the world.\nQ. It carries over 23 million passengers daily across the country.\nR. The network connects remote villages to major metropolitan cities.\nS. Efforts are underway to modernize the system with high-speed trains and digital ticketing.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces Indian Railways (opening). Q follows with 'It' providing passenger data. R describes the network's reach. S concludes with modernization efforts. Flow: Introduction -> Scale -> Reach -> Modernization.",
    difficulty: "Medium",
  },
  {
    id: 55,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Machu Picchu is an ancient Incan citadel located high in the Andes Mountains of Peru.\nQ. The site was abandoned during the Spanish conquest and remained unknown to the outside world.\nR. American historian Hiram Bingham brought it to international attention in 1911.\nS. It is now a UNESCO World Heritage Site and attracts hundreds of thousands of visitors annually.\n\nThe correct order is:",
    options: ["PQRS", "QRSP", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces Machu Picchu (opening). Q describes its abandonment. R follows with its rediscovery, using 'it' referring to the site. S concludes with its current status. Flow: Introduction -> Abandonment -> Rediscovery -> Current status.",
    difficulty: "Medium",
  },
  {
    id: 56,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Wright brothers made the first successful powered flight in 1903.\nQ. Their aircraft, the Wright Flyer, stayed airborne for only 12 seconds.\nR. Aviation technology advanced rapidly in the following decades.\nS. Within 66 years, humans had landed on the Moon.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "P introduces the Wright brothers and first flight (opening). Q provides details with 'Their aircraft'. R describes advancement. S concludes with the dramatic progression to the Moon landing. Flow: First flight -> Details -> Advancement -> Ultimate achievement.",
    difficulty: "Medium",
  },
  {
    id: 57,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Dead Sea is one of the saltiest bodies of water on Earth.\nQ. Its high salt concentration makes it impossible for most marine life to survive.\nR. However, the minerals in its water are believed to have therapeutic properties.\nS. Tourists flock to the Dead Sea to float effortlessly on its dense water.\n\nThe correct order is:",
    options: ["QRSP", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Dead Sea (opening). Q follows with 'Its high salt concentration'. R contrasts with 'However'. S concludes with tourist activity. Flow: Introduction -> Consequence of salt -> Benefit -> Tourism.",
    difficulty: "Medium",
  },
  {
    id: 58,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Smartphones have become an indispensable part of modern life.\nQ. They serve as communication devices, cameras, entertainment systems, and productivity tools.\nR. The first smartphone was introduced by IBM in 1994.\nS. Since then, the technology has evolved dramatically, with billions of users worldwide today.\n\nThe correct order is:",
    options: ["RSPQ", "PQRS", "QPRS", "SRPQ"],
    correct: 0,
    explanation:
      "R introduces the first smartphone historically (opening). S follows with 'Since then' referring to 1994. P states their current importance. Q elaborates with 'They' referring to smartphones. Flow: Origin -> Evolution -> Current importance -> Functions.",
    difficulty: "Medium",
  },
  {
    id: 59,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Sahara Desert is the largest hot desert in the world.\nQ. It spans across 11 countries in North Africa.\nR. Despite its harsh conditions, several communities have adapted to life in the desert.\nS. These communities rely on oases and trade routes for survival.\n\nThe correct order is:",
    options: ["QRSP", "PQRS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "P introduces the Sahara Desert (opening). Q follows with 'It'. R describes human adaptation with 'Despite'. S concludes with 'These communities' referring to those in R. Flow: Introduction -> Geography -> Human adaptation -> Survival methods.",
    difficulty: "Medium",
  },
  {
    id: 60,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Classical music has a rich history spanning several centuries.\nQ. Composers like Bach, Mozart, and Beethoven created works that are still performed today.\nR. The Baroque, Classical, and Romantic periods each contributed distinct styles.\nS. Modern orchestras continue to interpret and celebrate these timeless compositions.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "SPRQ"],
    correct: 2,
    explanation:
      "P introduces classical music's history (opening). R describes the periods. Q names specific composers and their lasting works. S concludes with 'these timeless compositions' referring to the works. Flow: History -> Periods -> Composers -> Modern continuation.",
    difficulty: "Medium",
  },
  {
    id: 61,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Coral reefs support approximately 25 percent of all marine species.\nQ. Coral reefs are often referred to as the rainforests of the sea.\nR. Rising ocean temperatures and acidification are causing widespread coral bleaching.\nS. Scientists warn that we could lose most of the world's reefs within decades if action is not taken.\n\nThe correct order is:",
    options: ["RSPQ", "SPRQ", "PRSQ", "QPRS"],
    correct: 3,
    explanation:
      "Q introduces coral reefs with a vivid comparison (opening). P provides a specific fact about biodiversity. R introduces the threat. S concludes with the warning and urgency. Flow: Introduction -> Importance -> Threat -> Warning.",
    difficulty: "Medium",
  },
  {
    id: 62,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Renaissance was a period of cultural and intellectual rebirth in Europe.\nQ. It began in Italy in the 14th century and spread across the continent.\nR. Artists like Leonardo da Vinci and Michelangelo produced masterpieces during this era.\nS. The movement also sparked advances in science, literature, and philosophy.\n\nThe correct order is:",
    options: ["PQRS", "QRSP", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the Renaissance (opening). Q provides time and place details with 'It'. R gives examples of artists with 'this era'. S adds more areas of impact with 'also'. Flow: Definition -> Timeline -> Art -> Broader impact.",
    difficulty: "Medium",
  },
  {
    id: 63,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Nile is the longest river in Africa and one of the longest in the world.\nQ. Ancient Egyptian civilization flourished along its banks for thousands of years.\nR. The river provided water for agriculture, transportation, and daily life.\nS. Even today, millions of people depend on the Nile for their livelihoods.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Nile (opening). Q describes the ancient civilization along 'its banks'. R explains the river's uses. S concludes with 'Even today', linking past to present. Flow: Introduction -> Historical significance -> Specific uses -> Current relevance.",
    difficulty: "Medium",
  },
  {
    id: 64,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Vaccines work by stimulating the immune system to recognize and fight specific pathogens.\nQ. Vaccination is one of the most effective public health interventions ever developed.\nR. The World Health Organization estimates that vaccines prevent 2-3 million deaths annually.\nS. Despite this, vaccine hesitancy has become a growing concern in many countries.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces vaccination's importance (opening). P explains how vaccines work. R provides statistics. S contrasts with 'Despite this', introducing hesitancy. Flow: Importance -> Mechanism -> Impact -> Challenge.",
    difficulty: "Medium",
  },
  {
    id: 65,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Wind energy is a clean and renewable source of power.\nQ. Modern wind turbines can generate enough electricity to power thousands of homes.\nR. Countries like Denmark and Germany have become leaders in wind energy adoption.\nS. The technology continues to improve, making wind power increasingly cost-effective.\n\nThe correct order is:",
    options: ["PQRS", "QRSP", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces wind energy (opening). Q describes the capability of wind turbines. R provides examples of leading countries. S concludes with ongoing technological improvement. Flow: Introduction -> Capability -> Leaders -> Future outlook.",
    difficulty: "Medium",
  },
  {
    id: 66,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Many students struggle to manage their time effectively during exam preparation.\nQ. Creating a study schedule and sticking to it can significantly improve performance.\nR. Experts also recommend taking regular breaks to maintain focus and avoid burnout.\nS. Additionally, practicing previous years' question papers helps build confidence.\n\nThe correct order is:",
    options: ["RSPQ", "SPRQ", "PQRS", "QPRS"],
    correct: 2,
    explanation:
      "P introduces the problem of time management (opening). Q offers the first solution. R adds another tip with 'also'. S provides yet another suggestion with 'Additionally'. Flow: Problem -> Solution 1 -> Solution 2 -> Solution 3.",
    difficulty: "Medium",
  },
  {
    id: 67,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Silk Road was an ancient network of trade routes connecting East and West.\nQ. Merchants traded silk, spices, precious metals, and other goods along these routes.\nR. The Silk Road also facilitated the exchange of ideas, religions, and cultures.\nS. Its influence on world history and globalization cannot be overstated.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the Silk Road (opening). Q describes trade along 'these routes'. R adds cultural exchange with 'also'. S concludes with 'Its influence'. Flow: Introduction -> Trade -> Cultural exchange -> Overall impact.",
    difficulty: "Medium",
  },
  {
    id: 68,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Indian Premier League has become one of the most popular cricket leagues globally.\nQ. It was founded in 2008 by the Board of Control for Cricket in India.\nR. The league features players from around the world competing for eight franchise teams.\nS. IPL matches attract millions of viewers both in stadiums and on television.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SPRQ"],
    correct: 0,
    explanation:
      "P introduces the IPL (opening). Q provides founding details with 'It'. R describes the format. S concludes with viewership. Flow: Introduction -> History -> Format -> Popularity.",
    difficulty: "Medium",
  },
  {
    id: 69,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The concept of zero was first used in ancient India.\nQ. Indian mathematician Brahmagupta formalized the rules for arithmetic involving zero in the 7th century.\nR. This mathematical innovation spread to the Arab world and eventually to Europe.\nS. Without zero, modern mathematics and computing would not be possible.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces zero's origin (opening). Q provides specific historical detail. R shows the spread with 'This mathematical innovation'. S concludes with zero's essential role. Flow: Origin -> Formalization -> Spread -> Importance.",
    difficulty: "Medium",
  },
  {
    id: 70,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Organic farming avoids the use of synthetic pesticides and fertilizers.\nQ. The demand for organic food has been rising steadily in recent years.\nR. Consumers are increasingly concerned about the health effects of chemical residues in food.\nS. As a result, organic farming practices are being adopted by more farmers worldwide.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RQPS", "PRSQ"],
    correct: 2,
    explanation:
      "R introduces consumer concern about chemicals (opening - the root cause). Q follows with the rising demand. P explains what organic farming involves. S concludes with 'As a result', showing the outcome. Flow: Concern -> Demand -> What organic means -> Adoption.",
    difficulty: "Medium",
  },
  {
    id: 71,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Mariana Trench is the deepest part of the world's oceans.\nQ. It is located in the western Pacific Ocean near the Mariana Islands.\nR. The deepest point, known as Challenger Deep, reaches nearly 11,000 meters.\nS. Only a handful of expeditions have successfully reached the bottom.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the Mariana Trench (opening). Q provides location with 'It'. R specifies the deepest point. S concludes with the difficulty of exploration. Flow: Introduction -> Location -> Depth -> Exploration.",
    difficulty: "Medium",
  },
  {
    id: 72,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The first public library in India was established in Kolkata in 1836.\nQ. Libraries have played a vital role in promoting literacy and education.\nR. Today, India has thousands of public libraries serving millions of readers.\nS. The National Library of India, also in Kolkata, is the largest library in the country.\n\nThe correct order is:",
    options: ["PRQS", "QPSR", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "Q introduces libraries' role broadly (opening). P gives the first Indian library's history. S continues about Kolkata's National Library with 'also in Kolkata'. R concludes with 'Today' and current numbers. Flow: Importance -> First library -> Largest library -> Current state.",
    difficulty: "Medium",
  },
  {
    id: 73,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These initiatives aim to reduce traffic congestion and air pollution in cities.\nQ. Many Indian cities are investing in metro rail systems and public transport.\nR. Delhi Metro, launched in 2002, has become a model for other cities.\nS. Cities like Bangalore, Mumbai, and Chennai are expanding their metro networks.\n\nThe correct order is:",
    options: ["RSPQ", "QPRS", "SPRQ", "QRSP"],
    correct: 1,
    explanation:
      "Q introduces the investment in metro systems (opening). P follows with 'These initiatives'. R provides a specific example. S gives more examples with other cities. Flow: Investment trend -> Aim -> Pioneer example -> Other cities.",
    difficulty: "Medium",
  },
  {
    id: 74,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The United Nations was established in 1945 after the end of World War II.\nQ. Its primary purpose is to maintain international peace and security.\nR. The organization has 193 member states and operates through several specialized agencies.\nS. Despite criticisms of its effectiveness, the UN remains the most important international body.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the UN (opening). Q states its purpose with 'Its'. R describes its structure. S concludes with an assessment. Flow: Establishment -> Purpose -> Structure -> Assessment.",
    difficulty: "Medium",
  },
  {
    id: 75,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The spice trade was one of the driving forces behind European exploration.\nQ. European nations sent expeditions to find direct sea routes to the spice-producing regions.\nR. Spices like pepper, cinnamon, and cloves were highly valued in medieval Europe.\nS. Vasco da Gama's voyage to India in 1498 opened a direct trade route.\n\nThe correct order is:",
    options: ["QSRP", "SPRQ", "RPQS", "PRSQ"],
    correct: 2,
    explanation:
      "R introduces the value of spices in medieval Europe (opening - sets context). P follows with the spice trade driving exploration. Q describes the expeditions. S concludes with Vasco da Gama's specific achievement. Flow: Value of spices -> Drove exploration -> Expeditions sent -> Success.",
    difficulty: "Medium",
  },
  {
    id: 76,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Blockchain technology was originally developed as the underlying system for Bitcoin.\nQ. It creates a decentralized and tamper-proof ledger of transactions.\nR. Beyond cryptocurrency, blockchain is now being used in supply chain management and healthcare.\nS. The technology has the potential to transform how data is stored and shared.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces blockchain technology (opening). Q explains how it works. R describes its expanding applications with 'Beyond cryptocurrency'. S concludes with its transformative potential. Flow: Origin -> Mechanism -> Applications -> Potential.",
    difficulty: "Medium",
  },
  {
    id: 77,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Sleep deprivation can lead to serious health problems including heart disease and obesity.\nQ. Adequate sleep is essential for physical and mental well-being.\nR. Experts recommend 7-9 hours of sleep per night for adults.\nS. Despite this advice, many people regularly get less than the recommended amount.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QRPS", "QPRS"],
    correct: 3,
    explanation:
      "Q introduces the importance of sleep (opening). P describes consequences of deprivation. R provides expert recommendations. S contrasts with 'Despite this advice'. Flow: Importance -> Risks -> Recommendation -> Reality.",
    difficulty: "Medium",
  },
  {
    id: 78,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Mughal Empire was one of the most powerful empires in Indian history.\nQ. It was founded by Babur in 1526 after the Battle of Panipat.\nR. Under Akbar, the empire reached its greatest extent and cultural glory.\nS. The Mughal legacy is visible in iconic structures like the Taj Mahal and Red Fort.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the Mughal Empire (opening). Q provides founding details with 'It'. R describes its peak under Akbar. S concludes with its lasting legacy. Flow: Introduction -> Founding -> Peak -> Legacy.",
    difficulty: "Medium",
  },
  {
    id: 79,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The world's oceans absorb about 30 percent of the carbon dioxide produced by humans.\nQ. This absorption is causing ocean acidification, which threatens marine ecosystems.\nR. Shellfish and corals are particularly vulnerable because acid dissolves their calcium carbonate shells.\nS. Scientists are researching ways to mitigate the effects of acidification on ocean life.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the ocean's role in absorbing CO2 (opening). Q follows with 'This absorption' and its consequence. R provides specific examples of affected species. S concludes with research efforts. Flow: Absorption -> Acidification -> Specific impact -> Research.",
    difficulty: "Medium",
  },
  {
    id: 80,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Meditation has been practiced for thousands of years in various cultures.\nQ. Scientific studies have shown that regular meditation reduces stress and anxiety.\nR. It involves focusing the mind on a particular object, thought, or activity.\nS. As more evidence of its benefits emerges, meditation is gaining popularity worldwide.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "SPRQ"],
    correct: 2,
    explanation:
      "P introduces meditation and its history (opening). R describes the practice with 'It'. Q provides scientific evidence. S concludes with 'As more evidence' and growing popularity. Flow: History -> Practice -> Evidence -> Growing popularity.",
    difficulty: "Medium",
  },
  {
    id: 81,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The first commercial telephone exchange was established in 1878.\nQ. Alexander Graham Bell is credited with inventing the telephone in 1876.\nR. The telephone revolutionized long-distance communication between people.\nS. Today, landline telephones have been largely replaced by mobile phones.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "Q introduces Bell and the telephone (opening). P follows chronologically with the first exchange. R describes the revolution. S concludes with 'Today' and the shift to mobile. Flow: Invention -> Early adoption -> Impact -> Modern evolution.",
    difficulty: "Medium",
  },
  {
    id: 82,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Periodic Table organizes chemical elements by their atomic number and properties.\nQ. Dmitri Mendeleev first published his version of the table in 1869.\nR. He even predicted the existence of elements that had not yet been discovered.\nS. His predictions were later confirmed, validating the table's scientific value.\n\nThe correct order is:",
    options: ["QPRS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the Periodic Table (opening). Q provides history with Mendeleev. R follows with 'He' referring to Mendeleev. S concludes with 'His predictions' being confirmed. Flow: What it is -> Who created it -> Predictions -> Validation.",
    difficulty: "Medium",
  },
  {
    id: 83,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The festival of Pongal is celebrated in Tamil Nadu to mark the harvest season.\nQ. Families gather to cook a special dish of rice with milk and jaggery.\nR. The celebration lasts for four days, each with its own significance.\nS. Pongal is also a time for thanking the Sun God and farm animals for the harvest.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces Pongal (opening). R describes the four-day celebration. Q details the cooking tradition. S adds the thanksgiving aspect with 'also'. Flow: Introduction -> Duration -> Tradition -> Thanksgiving.",
    difficulty: "Medium",
  },
  {
    id: 84,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Deforestation in the Western Ghats has led to severe ecological consequences.\nQ. The Western Ghats are a biodiversity hotspot running along India's western coast.\nR. They are home to numerous endemic species of plants and animals.\nS. Conservation programs are being implemented to protect the remaining forest cover.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QRPS", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces the Western Ghats (opening). R follows with 'They' referring to the Ghats. P describes the problem of deforestation. S concludes with conservation efforts. Flow: Introduction -> Biodiversity -> Threat -> Conservation.",
    difficulty: "Medium",
  },
  {
    id: 85,
    question:
      "Arrange the following sentences in the correct order:\n\nP. 3D printing technology allows objects to be created layer by layer from digital designs.\nQ. The technology was first developed in the 1980s for industrial prototyping.\nR. Today, 3D printing is used in medicine, aerospace, construction, and consumer products.\nS. Researchers are even exploring the possibility of 3D printing human organs for transplant.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces 3D printing technology (opening). Q provides historical background. R shows current applications with 'Today'. S concludes with future possibilities. Flow: What it is -> Origin -> Current uses -> Future potential.",
    difficulty: "Medium",
  },
  {
    id: 86,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Migration of birds is one of the most remarkable phenomena in nature.\nQ. These journeys can cover thousands of kilometers across continents and oceans.\nR. Birds migrate to find food, suitable climate, and breeding grounds.\nS. Scientists use satellite tracking to study migration patterns and routes.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "SPRQ"],
    correct: 2,
    explanation:
      "P introduces bird migration (opening). R explains the reasons for migration. Q describes 'These journeys' referring to migration. S concludes with how scientists study it. Flow: Introduction -> Reasons -> Scale -> Study methods.",
    difficulty: "Medium",
  },
  {
    id: 87,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Green Revolution in India transformed the country's agricultural output.\nQ. It was led by scientists like M.S. Swaminathan, who introduced high-yielding crop varieties.\nR. As a result, India became self-sufficient in food grain production.\nS. However, the heavy use of chemical fertilizers and pesticides raised environmental concerns.\n\nThe correct order is:",
    options: ["RSPQ", "PQRS", "SPRQ", "QRPS"],
    correct: 1,
    explanation:
      "P introduces the Green Revolution (opening). Q follows with 'It' and key figures. R shows the result with 'As a result'. S contrasts with 'However' and environmental concerns. Flow: Revolution -> Leaders -> Achievement -> Concerns.",
    difficulty: "Medium",
  },
  {
    id: 88,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The world's first computer, ENIAC, was developed in the 1940s.\nQ. It occupied an entire room and weighed about 30 tons.\nR. Since then, computers have become exponentially smaller and more powerful.\nS. Today, a single smartphone has more computing power than ENIAC ever did.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces ENIAC (opening). Q describes its size with 'It'. R shows the evolution with 'Since then'. S concludes with a modern comparison using 'Today'. Flow: First computer -> Description -> Evolution -> Modern comparison.",
    difficulty: "Medium",
  },
  {
    id: 89,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Chola dynasty was one of the longest-ruling dynasties in South Indian history.\nQ. Their naval expeditions extended their influence to Southeast Asia.\nR. The Cholas are known for their magnificent temple architecture and bronze sculptures.\nS. The Brihadeeswarar Temple in Thanjavur, built by Raja Raja Chola, is a UNESCO World Heritage Site.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "PQRS"],
    correct: 2,
    explanation:
      "P introduces the Chola dynasty (opening). R describes their artistic achievements. Q describes their naval power. S provides a specific example. Flow: Introduction -> Art and culture -> Naval power -> Specific monument.",
    difficulty: "Medium",
  },
  {
    id: 90,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Renewable energy sources now account for over 25 percent of global electricity generation.\nQ. The transition from fossil fuels to renewable energy is accelerating worldwide.\nR. Solar and wind power have seen the fastest growth among all energy sources.\nS. Experts predict that renewables will surpass fossil fuels within the next two decades.\n\nThe correct order is:",
    options: ["RSPQ", "SPRQ", "QPRS", "PRQS"],
    correct: 2,
    explanation:
      "Q introduces the energy transition (opening). P provides the current share. R specifies the fastest growing renewables. S concludes with expert predictions. Flow: Trend -> Current status -> Details -> Future prediction.",
    difficulty: "Medium",
  },
  {
    id: 91,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Indus Valley Civilization was one of the earliest urban civilizations in the world.\nQ. Archaeological excavations at Mohenjo-daro and Harappa revealed sophisticated city planning.\nR. The cities had well-organized drainage systems, granaries, and public baths.\nS. The civilization declined around 1900 BCE, possibly due to climate change or river shifts.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the Indus Valley Civilization (opening). Q describes archaeological discoveries. R details the city features. S concludes with the decline. Flow: Introduction -> Evidence -> City features -> Decline.",
    difficulty: "Medium",
  },
  {
    id: 92,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Cybersecurity threats are becoming increasingly sophisticated and frequent.\nQ. Organizations are investing heavily in security measures to protect their data.\nR. Ransomware attacks alone caused billions of dollars in damages last year.\nS. Experts emphasize that employee training is just as important as technical defenses.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "SPRQ"],
    correct: 2,
    explanation:
      "P introduces cybersecurity threats (opening). R provides a specific example of damage. Q describes organizational response. S concludes with expert advice. Flow: Threat -> Specific damage -> Response -> Expert recommendation.",
    difficulty: "Medium",
  },
  {
    id: 93,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The tradition of storytelling has existed in every human culture since ancient times.\nQ. Stories were originally passed down orally from generation to generation.\nR. With the invention of writing, stories could be preserved more accurately.\nS. Today, storytelling continues to evolve through books, films, podcasts, and digital media.\n\nThe correct order is:",
    options: ["RSPQ", "PQRS", "SPRQ", "QRPS"],
    correct: 1,
    explanation:
      "P introduces storytelling (opening). Q describes oral tradition. R shows the evolution with writing. S concludes with modern formats using 'Today'. Flow: Ancient tradition -> Oral form -> Written form -> Modern forms.",
    difficulty: "Medium",
  },
  {
    id: 94,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Right to Education Act made free and compulsory education a fundamental right for children aged 6-14.\nQ. India has made significant strides in improving access to education.\nR. However, the quality of education in many government schools remains a concern.\nS. Initiatives like mid-day meal schemes have helped increase enrollment and attendance.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QPSR", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces India's educational progress (opening). P provides a specific legislative milestone. S describes supportive initiatives. R contrasts with 'However', noting quality concerns. Flow: Progress -> Key law -> Supporting initiatives -> Remaining challenge.",
    difficulty: "Medium",
  },
  {
    id: 95,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Tea is the most widely consumed beverage in India after water.\nQ. The country is one of the largest producers and exporters of tea globally.\nR. Assam and Darjeeling are famous for their distinctive tea varieties.\nS. The British introduced large-scale tea cultivation in India during the colonial period.\n\nThe correct order is:",
    options: ["PQSR", "QRPS", "SPRQ", "RSPQ"],
    correct: 0,
    explanation:
      "P introduces tea's popularity in India (opening). Q adds India's producer status. S provides historical context about British introduction. R concludes with specific famous varieties. Flow: Popularity -> Production status -> History -> Famous varieties.",
    difficulty: "Medium",
  },
  {
    id: 96,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Nobel Prize was established by the will of Alfred Nobel, the inventor of dynamite.\nQ. Nobel wanted to use his fortune to recognize outstanding contributions to humanity.\nR. The first Nobel Prizes were awarded in 1901 in five categories.\nS. Since then, the prize has become the most prestigious award in the world.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Nobel Prize and Alfred Nobel (opening). Q explains his motivation. R provides the first award date. S concludes with 'Since then' and its current status. Flow: Establishment -> Motivation -> First awards -> Current prestige.",
    difficulty: "Medium",
  },
  {
    id: 97,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Urban farming is gaining popularity in cities around the world.\nQ. Rooftop gardens and vertical farms are being used to grow fresh produce.\nR. These methods reduce the distance food travels from farm to table.\nS. Urban farming also helps reduce the heat island effect in concrete-heavy cities.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces urban farming (opening). Q describes specific methods. R explains a benefit with 'These methods'. S adds another benefit with 'also'. Flow: Trend -> Methods -> Benefit 1 -> Benefit 2.",
    difficulty: "Medium",
  },
  {
    id: 98,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Konark Sun Temple in Odisha is designed in the shape of a giant chariot.\nQ. It was built by King Narasimhadeva I of the Eastern Ganga dynasty in the 13th century.\nR. The temple is adorned with intricate carvings depicting various aspects of life.\nS. Despite significant damage over the centuries, it remains a masterpiece of Indian architecture.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the Konark Sun Temple (opening). Q provides historical context with 'It'. R describes the carvings. S concludes with 'Despite' damage, affirming its significance. Flow: Introduction -> History -> Art -> Current status.",
    difficulty: "Medium",
  },
  {
    id: 99,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Drones are increasingly being used in agriculture for crop monitoring and pesticide spraying.\nQ. The technology offers significant advantages in terms of efficiency and precision.\nR. Farmers can cover large areas in a fraction of the time required by traditional methods.\nS. However, regulatory challenges and high costs remain barriers to widespread adoption.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PQRS", "SPRQ"],
    correct: 2,
    explanation:
      "P introduces drone use in agriculture (opening). Q describes advantages. R elaborates on efficiency. S contrasts with 'However', noting challenges. Flow: Application -> Advantages -> Specific benefit -> Challenges.",
    difficulty: "Medium",
  },
  {
    id: 100,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Sundarbans is the largest mangrove forest in the world.\nQ. It spans across India and Bangladesh at the delta of the Ganges river.\nR. The forest is home to the Royal Bengal Tiger and numerous other species.\nS. Rising sea levels due to climate change threaten to submerge large parts of the Sundarbans.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "SPRQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Sundarbans (opening). Q provides location with 'It'. R describes biodiversity. S concludes with the threat of climate change. Flow: Introduction -> Location -> Wildlife -> Threat.",
    difficulty: "Medium",
  },
];

export const mcqQuestions = [
  {
    id: 1,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Furthermore, the economic implications of such a policy shift would disproportionately affect developing nations.\nQ. The debate over carbon taxation has intensified as nations struggle to meet their emission reduction targets.\nR. Critics argue that without a globally coordinated approach, carbon taxes could lead to carbon leakage.\nS. Proponents, however, contend that the long-term environmental benefits outweigh the short-term economic costs.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SPQR"],
    correct: 0,
    explanation:
      "Q introduces the debate (opening). R presents critics' view about carbon leakage. P adds to the criticism with 'Furthermore'. S provides the counterargument with 'however'. Flow: Debate -> Criticism -> More criticism -> Counter.",
    difficulty: "Hard",
  },
  {
    id: 2,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resulting cognitive dissonance often compels individuals to rationalize their choices retroactively.\nQ. Behavioral economists have demonstrated that human decision-making is far from rational.\nR. This phenomenon, known as choice-supportive bias, has significant implications for consumer behavior.\nS. Studies reveal that people systematically overvalue options they have already chosen.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QSPR", "SPQR"],
    correct: 2,
    explanation:
      "Q introduces behavioral economics and irrational decisions (opening). S provides specific evidence about overvaluing choices. P follows with 'The resulting cognitive dissonance'. R concludes with 'This phenomenon' referring to the bias described. Flow: Field introduction -> Evidence -> Psychological mechanism -> Named phenomenon.",
    difficulty: "Hard",
  },
  {
    id: 3,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The implications of this discovery extend beyond astrophysics to fundamental questions about the nature of reality.\nQ. In 2015, the Laser Interferometer Gravitational-Wave Observatory detected gravitational waves for the first time.\nR. These ripples in spacetime had been predicted by Einstein's general theory of relativity a century earlier.\nS. The detection confirmed that massive cosmic events like black hole mergers send waves through the fabric of space.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "SPRQ", "QSRP"],
    correct: 3,
    explanation:
      "Q introduces the LIGO detection (opening - specific event). S explains what the detection confirmed. R connects to Einstein's prediction with 'These ripples'. P concludes with broader implications of 'this discovery'. Flow: Detection -> What was confirmed -> Historical prediction -> Implications.",
    difficulty: "Hard",
  },
  {
    id: 4,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Consequently, the traditional model of parliamentary sovereignty has come under increasing strain.\nQ. The proliferation of international treaties and supranational organizations has reshaped the concept of national sovereignty.\nR. Nations must now balance domestic legislative autonomy with obligations arising from global governance frameworks.\nS. This tension is particularly evident in areas such as trade policy, human rights, and environmental regulation.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the reshaping of sovereignty (opening). P follows with 'Consequently', showing the impact on parliamentary sovereignty. R describes the balancing act. S concludes with specific areas where 'This tension' is visible. Flow: Change -> Consequence -> Challenge -> Specific areas.",
    difficulty: "Hard",
  },
  {
    id: 5,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Moreover, the ethical implications of creating organisms with novel genetic traits remain largely unresolved.\nQ. The advent of CRISPR-Cas9 gene editing technology has opened unprecedented possibilities in genetic engineering.\nR. While the technology promises cures for genetic diseases, it also raises concerns about unintended mutations.\nS. Regulatory frameworks have struggled to keep pace with the rapid advancement of this technology.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QRPS", "SPQR"],
    correct: 2,
    explanation:
      "Q introduces CRISPR technology (opening). R presents both promise and concern. P adds another concern with 'Moreover'. S concludes with regulatory challenges. Flow: Technology -> Promise vs. concern -> Ethical issues -> Regulatory lag.",
    difficulty: "Hard",
  },
  {
    id: 6,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The paradox lies in the fact that increased connectivity has simultaneously fostered both global understanding and tribalism.\nQ. Digital communication platforms have fundamentally altered the dynamics of public discourse.\nR. Algorithms that prioritize engagement over accuracy have created echo chambers reinforcing existing biases.\nS. This algorithmic curation has effectively fragmented the shared informational commons that democracy requires.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces digital platforms and public discourse (opening). P describes the paradox. R explains the mechanism of echo chambers. S concludes with 'This algorithmic curation' and its democratic implications. Flow: Platforms -> Paradox -> Mechanism -> Consequence.",
    difficulty: "Hard",
  },
  {
    id: 7,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These disparities are further compounded by differential access to quality healthcare and nutrition.\nQ. Socioeconomic stratification has been shown to have a measurable impact on cognitive development in children.\nR. Longitudinal studies indicate that children from lower-income households score significantly lower on standardized assessments.\nS. Addressing these interconnected factors requires a comprehensive, multi-sectoral policy approach.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QRPS", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces the link between socioeconomic status and cognitive development (opening). R provides evidence with 'Longitudinal studies'. P adds compounding factors with 'These disparities'. S concludes with the solution needed for 'these interconnected factors'. Flow: Claim -> Evidence -> Compounding factors -> Solution.",
    difficulty: "Hard",
  },
  {
    id: 8,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resulting data asymmetry between corporations and consumers has created a new form of market failure.\nQ. The commodification of personal data has emerged as one of the defining issues of the digital economy.\nR. Users often unknowingly consent to extensive data collection when they agree to lengthy terms of service.\nS. Regulatory responses like the GDPR attempt to restore balance, but enforcement remains inconsistent.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces data commodification (opening). R describes user consent issues. P follows with 'The resulting data asymmetry'. S concludes with regulatory response. Flow: Issue -> How it happens -> Consequence -> Response.",
    difficulty: "Hard",
  },
  {
    id: 9,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This interdependence means that a financial crisis in one country can quickly cascade across the global economy.\nQ. The interconnectedness of modern financial markets has created systemic risks that were unimaginable decades ago.\nR. The 2008 global financial crisis demonstrated the devastating consequences of such contagion effects.\nS. In response, international regulatory bodies have implemented stricter capital requirements and stress-testing protocols.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QPRS", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces interconnectedness and systemic risk (opening). P elaborates on 'This interdependence'. R provides the 2008 example of 'such contagion effects'. S concludes with 'In response' to the crisis. Flow: Systemic risk -> How it works -> Example -> Response.",
    difficulty: "Hard",
  },
  {
    id: 10,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Nevertheless, the practical challenges of implementing quantum computing at scale remain formidable.\nQ. Quantum computing represents a paradigm shift in computational capability.\nR. Unlike classical computers that use binary bits, quantum computers leverage qubits that can exist in multiple states simultaneously.\nS. This property, known as superposition, theoretically allows quantum computers to solve certain problems exponentially faster.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "SPRQ", "QRSP"],
    correct: 3,
    explanation:
      "Q introduces quantum computing (opening). R explains the technical difference. S describes 'This property' of superposition. P concludes with practical challenges using 'Nevertheless'. Flow: Paradigm shift -> Technical basis -> Theoretical advantage -> Practical challenges.",
    difficulty: "Hard",
  },
  {
    id: 11,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The phenomenon of antibiotic resistance is accelerating at an alarming rate globally.\nQ. This resistance develops when bacteria evolve mechanisms to survive antibiotic treatments.\nR. The overuse of antibiotics in both human medicine and animal husbandry has exacerbated the problem.\nS. Without effective interventions, experts predict that resistant infections could cause 10 million deaths annually by 2050.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces antibiotic resistance (opening). Q explains the mechanism with 'This resistance'. R identifies the cause of exacerbation. S concludes with the dire prediction. Flow: Problem -> Mechanism -> Cause -> Future projection.",
    difficulty: "Hard",
  },
  {
    id: 12,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These neural pathways, once established, become increasingly difficult to modify in adulthood.\nQ. Neuroscientific research has revealed that early childhood experiences fundamentally shape brain architecture.\nR. Adverse childhood experiences can alter the stress response system, leading to lifelong health consequences.\nS. This understanding has prompted calls for greater investment in early childhood intervention programs.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "QPRS"],
    correct: 3,
    explanation:
      "Q introduces the neuroscience of early childhood (opening). P follows with 'These neural pathways'. R describes adverse experiences. S concludes with 'This understanding' prompting action. Flow: Research finding -> Neural pathway development -> Adverse effects -> Policy response.",
    difficulty: "Hard",
  },
  {
    id: 13,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This erosion of institutional trust has created fertile ground for populist movements to gain traction.\nQ. Public trust in democratic institutions has declined significantly across Western democracies in recent decades.\nR. Populist leaders exploit this disillusionment by offering simple solutions to complex systemic problems.\nS. The resulting polarization threatens the deliberative processes upon which democratic governance depends.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces declining trust (opening). P follows with 'This erosion' creating space for populism. R describes how populists exploit 'this disillusionment'. S concludes with the threat of 'resulting polarization'. Flow: Trust decline -> Populism opportunity -> Exploitation -> Democratic threat.",
    difficulty: "Hard",
  },
  {
    id: 14,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Epigenetic modifications can be influenced by environmental factors such as diet, stress, and exposure to toxins.\nQ. The field of epigenetics has challenged the traditional understanding that genes alone determine biological outcomes.\nR. Unlike genetic mutations, epigenetic changes do not alter the DNA sequence but affect gene expression.\nS. Remarkably, some epigenetic changes can be transmitted across generations, raising profound questions about heredity.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "Q introduces epigenetics (opening). R explains the mechanism. P describes environmental influences. S concludes with the remarkable finding about transgenerational transmission. Flow: Field introduction -> Mechanism -> Influences -> Transgenerational impact.",
    difficulty: "Hard",
  },
  {
    id: 15,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The concentration of media ownership in fewer hands has raised concerns about editorial independence and diversity of viewpoints.\nQ. Moreover, the economic model of advertising-supported journalism creates incentives that may conflict with public interest reporting.\nR. These structural pressures have contributed to the rise of alternative media sources, though their reliability varies enormously.\nS. The media landscape has undergone a dramatic transformation in the 21st century.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "SPQR", "QRSP"],
    correct: 2,
    explanation:
      "S introduces the media transformation (opening). P describes ownership concentration concerns. Q adds another issue with 'Moreover'. R concludes with 'These structural pressures' and their effect. Flow: Transformation -> Ownership concern -> Economic pressure -> Consequence.",
    difficulty: "Hard",
  },
  {
    id: 16,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The philosophical implications of artificial general intelligence extend to questions about consciousness and moral agency.\nQ. Current AI systems, despite their impressive capabilities, remain narrowly focused on specific tasks.\nR. The transition from narrow AI to artificial general intelligence would represent a qualitative leap in machine capability.\nS. If machines were to achieve genuine understanding, the distinction between natural and artificial intelligence could become meaningless.\n\nThe correct order is:",
    options: ["PRSQ", "QRPS", "RSPQ", "SPRQ"],
    correct: 1,
    explanation:
      "Q introduces current AI limitations (opening). R describes the leap to AGI. P raises philosophical implications. S concludes with the ultimate question about understanding. Flow: Current state -> Future leap -> Philosophical questions -> Ultimate implication.",
    difficulty: "Hard",
  },
  {
    id: 17,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These geological processes, occurring over millions of years, have shaped the Earth's current topography.\nQ. Plate tectonics theory explains how the Earth's lithosphere is divided into several large and small plates.\nR. The interactions between plates at their boundaries produce earthquakes, volcanic eruptions, and mountain formation.\nS. Understanding these dynamics is crucial for predicting seismic activity and mitigating natural disaster risks.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces plate tectonics theory (opening). R describes plate interactions. P explains 'These geological processes' and their long-term effects. S concludes with the importance of understanding 'these dynamics'. Flow: Theory -> Interactions -> Long-term effects -> Practical importance.",
    difficulty: "Hard",
  },
  {
    id: 18,
    question:
      "Arrange the following sentences in the correct order:\n\nP. In the absence of a universal basic income, displaced workers face the prospect of structural unemployment.\nQ. The fourth industrial revolution, characterized by automation and AI, is fundamentally reshaping labor markets.\nR. Traditional retraining programs may prove insufficient as the pace of technological change outstrips the speed of skill acquisition.\nS. This displacement is not limited to manual labor; increasingly, cognitive tasks are being automated as well.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QSRP", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces the fourth industrial revolution (opening). S describes 'This displacement' expanding beyond manual labor. R discusses retraining limitations. P concludes with the prospect of structural unemployment. Flow: Revolution -> Broad displacement -> Retraining inadequacy -> Unemployment risk.",
    difficulty: "Hard",
  },
  {
    id: 19,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The permafrost layer, which has remained frozen for thousands of years, is now thawing at an unprecedented rate.\nQ. Arctic warming is occurring at approximately twice the rate of the global average.\nR. This thawing releases methane, a greenhouse gas far more potent than carbon dioxide.\nS. Scientists fear that this positive feedback loop could accelerate climate change beyond current projections.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces Arctic warming (opening). P describes permafrost thawing as a consequence. R explains 'This thawing' releases methane. S concludes with the feedback loop concern. Flow: Warming -> Permafrost thawing -> Methane release -> Feedback loop.",
    difficulty: "Hard",
  },
  {
    id: 20,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The therapeutic potential of psychedelic substances is being reconsidered after decades of prohibition.\nQ. Clinical trials have shown promising results in treating conditions such as PTSD and treatment-resistant depression.\nR. These findings have prompted regulatory bodies to reconsider the scheduling of certain psychedelic compounds.\nS. However, the stigma associated with these substances continues to impede research funding and public acceptance.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the reconsideration of psychedelics (opening). Q provides clinical evidence. R describes regulatory response to 'These findings'. S concludes with the persisting challenge using 'However'. Flow: Reconsideration -> Evidence -> Regulatory response -> Remaining barriers.",
    difficulty: "Hard",
  },
  {
    id: 21,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resulting homogenization of global culture has sparked debates about the preservation of indigenous traditions.\nQ. Cultural globalization has accelerated the exchange of ideas, values, and practices across national boundaries.\nR. While some view this exchange as enriching, others see it as a form of cultural imperialism.\nS. Efforts to protect intangible cultural heritage through UNESCO programs represent one response to these concerns.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "QRPS"],
    correct: 3,
    explanation:
      "Q introduces cultural globalization (opening). R presents contrasting views with 'this exchange'. P describes 'The resulting homogenization'. S concludes with UNESCO responses to 'these concerns'. Flow: Globalization -> Perspectives -> Homogenization debate -> Preservation efforts.",
    difficulty: "Hard",
  },
  {
    id: 22,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Furthermore, the ethical dimensions of allocating scarce organs raise fundamental questions about justice and fairness.\nQ. The shortage of donor organs remains one of the most pressing challenges in modern transplant medicine.\nR. Advances in xenotransplantation and bioengineered organs offer potential solutions to this chronic shortage.\nS. Until these technologies mature, however, thousands of patients will continue to die on waiting lists.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "QRPS"],
    correct: 1,
    explanation:
      "Q introduces the organ shortage (opening). P adds ethical dimensions with 'Furthermore'. R presents potential solutions to 'this chronic shortage'. S concludes with 'these technologies' and the interim reality using 'however'. Flow: Problem -> Ethics -> Solutions -> Current reality.",
    difficulty: "Hard",
  },
  {
    id: 23,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The heliocentric model's acceptance illustrates how scientific paradigms shift when evidence becomes overwhelming.\nQ. For centuries, the geocentric model of the universe, which placed Earth at the center, was accepted as truth.\nR. Copernicus challenged this view by proposing that the Earth and other planets revolve around the Sun.\nS. His theory was initially met with fierce resistance from both the church and the scientific establishment.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QRSP", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces the geocentric model (opening - historical context). R describes Copernicus challenging 'this view'. S follows with 'His theory' and the resistance. P concludes with the broader lesson about paradigm shifts. Flow: Old model -> Challenge -> Resistance -> Paradigm shift lesson.",
    difficulty: "Hard",
  },
  {
    id: 24,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These synthetic media can be used to manipulate public opinion, commit fraud, or damage reputations.\nQ. Deepfake technology uses artificial intelligence to create highly realistic but fabricated audio and video content.\nR. Detection algorithms are being developed, but they struggle to keep pace with the improving quality of deepfakes.\nS. The legal and regulatory frameworks for addressing deepfake misuse remain largely inadequate.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces deepfake technology (opening). P describes the dangers of 'These synthetic media'. R discusses detection challenges. S concludes with inadequate legal frameworks. Flow: Technology -> Dangers -> Detection difficulty -> Legal gaps.",
    difficulty: "Hard",
  },
  {
    id: 25,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The microbiome's influence extends to immune function, metabolism, and even neurological processes.\nQ. Recent research has revealed that the human gut microbiome plays a far more significant role in health than previously understood.\nR. Disruptions to the microbiome through antibiotics or poor diet have been linked to conditions ranging from obesity to depression.\nS. This emerging understanding is driving the development of microbiome-based therapeutics and personalized nutrition plans.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the gut microbiome's significance (opening). P elaborates on 'The microbiome's influence'. R describes disruption consequences. S concludes with 'This emerging understanding' driving new approaches. Flow: Significance -> Scope of influence -> Disruption effects -> New therapeutics.",
    difficulty: "Hard",
  },
  {
    id: 26,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The concept of a circular economy challenges the traditional linear model of produce, consume, and dispose.\nQ. In a circular economy, products are designed for durability, reuse, and eventual recycling.\nR. This approach significantly reduces waste and the demand for raw materials.\nS. However, transitioning to a fully circular economy requires fundamental changes in manufacturing, consumer behavior, and policy.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces the circular economy concept (opening). Q describes how it works. R shows 'This approach' and its benefits. S concludes with challenges using 'However'. Flow: Concept -> How it works -> Benefits -> Challenges.",
    difficulty: "Hard",
  },
  {
    id: 27,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Critics contend that such surveillance capabilities represent an unprecedented threat to civil liberties.\nQ. The proliferation of mass surveillance technologies has fundamentally altered the relationship between states and citizens.\nR. Proponents argue that these tools are essential for national security and counter-terrorism efforts.\nS. Striking the appropriate balance between security and privacy remains one of the defining challenges of the digital age.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SPRQ"],
    correct: 0,
    explanation:
      "Q introduces mass surveillance (opening). R presents the security argument with 'these tools'. P offers the opposing view. S concludes with the balancing challenge. Flow: Surveillance growth -> Security argument -> Civil liberties concern -> Balance challenge.",
    difficulty: "Hard",
  },
  {
    id: 28,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The decline in pollinator populations has alarmed ecologists and agricultural scientists alike.\nQ. Without adequate pollination, crop yields could decline dramatically, threatening global food security.\nR. Neonicotinoid pesticides, habitat loss, and climate change have been identified as the primary drivers of this decline.\nS. Integrated pest management strategies that protect pollinators while maintaining crop protection are urgently needed.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PRQS", "PQRS"],
    correct: 2,
    explanation:
      "P introduces pollinator decline (opening). R identifies causes of 'this decline'. Q describes the consequences for food security. S concludes with needed solutions. Flow: Decline -> Causes -> Consequences -> Solutions needed.",
    difficulty: "Hard",
  },
  {
    id: 29,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Moreover, the concentration of rare earth mining in a few countries creates geopolitical vulnerabilities.\nQ. The extraction of rare earth elements, essential for modern electronics, poses significant environmental challenges.\nR. Mining operations produce toxic waste that contaminates water sources and degrades surrounding ecosystems.\nS. Developing sustainable extraction methods and recycling technologies is therefore both an environmental and strategic imperative.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces rare earth extraction and its challenges (opening). R describes the environmental damage. P adds geopolitical concerns with 'Moreover'. S concludes with 'therefore', stating the imperative. Flow: Challenge -> Environmental damage -> Geopolitical risk -> Imperative.",
    difficulty: "Hard",
  },
  {
    id: 30,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The doctrine of separation of powers, fundamental to democratic governance, is being tested in new ways.\nQ. Executive overreach through emergency powers and executive orders has expanded presidential authority.\nR. Judicial review serves as a check, but the appointment process for judges has become increasingly politicized.\nS. These institutional tensions underscore the fragility of constitutional safeguards in times of political polarization.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces separation of powers being tested (opening). Q describes executive overreach. R discusses judicial checks and their politicization. S concludes with 'These institutional tensions'. Flow: Doctrine under stress -> Executive overreach -> Judicial politicization -> Fragility of safeguards.",
    difficulty: "Hard",
  },
  {
    id: 31,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Furthermore, the entrenchment of algorithmic decision-making in lending, hiring, and criminal justice raises serious due process concerns.\nQ. The pervasive integration of artificial intelligence into decision-making processes has outpaced the development of governance frameworks.\nR. Existing legal concepts like accountability and transparency become ambiguous when applied to opaque algorithmic systems.\nS. A new regulatory paradigm that addresses the unique challenges of AI governance is urgently needed.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces AI integration outpacing governance (opening). R describes legal ambiguity. P adds specific concerns with 'Furthermore'. S concludes with the need for new regulation. Flow: Gap -> Legal ambiguity -> Specific concerns -> Needed response.",
    difficulty: "Hard",
  },
  {
    id: 32,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This linguistic extinction represents an irreversible loss of human knowledge and cultural diversity.\nQ. Linguists estimate that approximately half of the world's 7,000 languages will disappear by the end of this century.\nR. Each language encodes unique ways of understanding the world, including ecological knowledge accumulated over millennia.\nS. Digital documentation projects and community-based language revitalization programs offer some hope for preservation.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the scale of language loss (opening). P describes 'This linguistic extinction' as an irreversible loss. R elaborates on what each language encodes. S concludes with preservation efforts. Flow: Scale of loss -> Significance -> What is lost -> Preservation efforts.",
    difficulty: "Hard",
  },
  {
    id: 33,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resulting 'tragedy of the commons' in space poses risks to future space exploration and satellite-dependent services.\nQ. Space debris has emerged as a critical threat to the long-term sustainability of orbital environments.\nR. Each collision generates thousands of fragments, exponentially increasing the probability of further collisions.\nS. This cascading effect, known as Kessler syndrome, could render certain orbits unusable within decades.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QRSP", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces space debris threat (opening). R describes the collision cascade. S names 'This cascading effect' as Kessler syndrome. P concludes with 'The resulting tragedy of the commons'. Flow: Threat -> Collision physics -> Named syndrome -> Broader implications.",
    difficulty: "Hard",
  },
  {
    id: 34,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These autonomous systems raise profound ethical questions about accountability when lethal force is deployed without human oversight.\nQ. The development of lethal autonomous weapons systems represents a paradigm shift in military technology.\nR. International humanitarian law, designed for human decision-makers, may be inadequate for governing machine-made life-or-death decisions.\nS. A preemptive ban on fully autonomous weapons has been proposed, but major military powers have resisted such measures.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces autonomous weapons (opening). P raises ethical questions about 'These autonomous systems'. R discusses the inadequacy of existing law. S concludes with the proposed ban and resistance. Flow: Technology -> Ethics -> Legal gaps -> International response.",
    difficulty: "Hard",
  },
  {
    id: 35,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The placebo effect demonstrates that belief and expectation can produce measurable physiological changes.\nQ. Neuroimaging studies have shown that placebos can activate the same brain regions as active treatments.\nR. This finding challenges the strict mind-body dualism that has long dominated Western medicine.\nS. Integrating an understanding of placebo mechanisms into clinical practice could enhance treatment outcomes across many conditions.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces the placebo effect (opening). Q provides neuroimaging evidence. R describes 'This finding' challenging dualism. S concludes with clinical implications. Flow: Concept -> Evidence -> Paradigm challenge -> Clinical potential.",
    difficulty: "Hard",
  },
  {
    id: 36,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The interplay between genetic predisposition and environmental triggers complicates efforts to predict and prevent autoimmune conditions.\nQ. Autoimmune diseases occur when the immune system mistakenly attacks the body's own healthy cells and tissues.\nR. The prevalence of autoimmune disorders has been increasing in industrialized nations, suggesting environmental factors play a significant role.\nS. The hygiene hypothesis proposes that reduced exposure to pathogens in childhood may contribute to immune system dysregulation.\n\nThe correct order is:",
    options: ["PRQS", "QRSP", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces autoimmune diseases (opening). R notes the increasing prevalence. S provides a hypothesis explaining the trend. P concludes with the genetic-environmental interplay. Flow: Definition -> Trend -> Hypothesis -> Complexity.",
    difficulty: "Hard",
  },
  {
    id: 37,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This concept challenges traditional notions of individual ownership and has implications for tax policy and social welfare programs.\nQ. The economic concept of common wealth refers to resources and value created collectively by society rather than by individuals alone.\nR. Infrastructure, public education, and the rule of law all contribute to the conditions that enable private wealth creation.\nS. Proponents argue that a more equitable distribution of this collectively generated wealth is both just and economically efficient.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces the concept of common wealth (opening). R provides examples of collective contributions. P discusses the implications of 'This concept'. S concludes with the argument for redistribution. Flow: Concept -> Examples -> Implications -> Advocacy.",
    difficulty: "Hard",
  },
  {
    id: 38,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Vertical farming uses controlled-environment agriculture to grow crops in stacked layers within urban settings.\nQ. The technology addresses the challenge of feeding growing urban populations while minimizing environmental impact.\nR. However, the high energy costs associated with artificial lighting and climate control currently limit its economic viability.\nS. Advances in LED technology and renewable energy integration may eventually make vertical farming commercially competitive.\n\nThe correct order is:",
    options: ["QRPS", "RSPQ", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces vertical farming (opening). Q describes its purpose. R presents the economic challenge with 'However'. S concludes with potential solutions. Flow: What it is -> Why it matters -> Current limitation -> Future potential.",
    difficulty: "Hard",
  },
  {
    id: 39,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These patterns, once identified, can reveal vulnerabilities that traditional analysis might overlook.\nQ. Network theory has emerged as a powerful tool for understanding the structure and dynamics of complex systems.\nR. By analyzing the connections between nodes in a network, researchers can identify critical points of failure.\nS. Applications range from predicting the spread of epidemics to identifying systemic risks in financial markets.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces network theory (opening). R describes the analysis method. P discusses 'These patterns' and their revelatory power. S concludes with applications. Flow: Theory -> Method -> Insight -> Applications.",
    difficulty: "Hard",
  },
  {
    id: 40,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This demographic shift will strain pension systems, healthcare infrastructure, and labor markets simultaneously.\nQ. Many developed nations are facing an unprecedented demographic challenge as their populations age rapidly.\nR. Japan, with nearly 30 percent of its population over 65, offers a glimpse of the challenges ahead for other nations.\nS. Immigration policies and technological solutions such as automation are being explored as potential responses.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the aging population challenge (opening). P describes 'This demographic shift' and its effects. R provides Japan as a specific example. S concludes with potential responses. Flow: Challenge -> Consequences -> Example -> Responses.",
    difficulty: "Hard",
  },
  {
    id: 41,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The discovery that telomere shortening is associated with cellular aging has opened new avenues in gerontology.\nQ. Telomeres are protective caps at the ends of chromosomes that shorten with each cell division.\nR. Some researchers believe that interventions to maintain telomere length could slow or even reverse aspects of aging.\nS. However, the relationship between telomere length and longevity is more complex than initially assumed.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces telomeres (opening). P connects telomere shortening to aging. R describes the potential interventions. S contrasts with 'However' about complexity. Flow: What telomeres are -> Aging connection -> Potential interventions -> Complexity caveat.",
    difficulty: "Hard",
  },
  {
    id: 42,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Colonial cartography often imposed arbitrary boundaries that divided ethnic groups and merged rival communities.\nQ. The legacy of colonialism continues to shape political instability in many regions of Africa and the Middle East.\nR. These artificial borders have been a persistent source of ethnic conflict and separatist movements.\nS. Post-colonial nation-building efforts have struggled to forge national identities within these inherited boundaries.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces the colonial legacy (opening). P describes colonial cartography. R follows with 'These artificial borders' and their consequences. S concludes with nation-building challenges. Flow: Legacy -> How borders were drawn -> Resulting conflicts -> Nation-building struggles.",
    difficulty: "Hard",
  },
  {
    id: 43,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This vulnerability is amplified by the interconnected nature of modern infrastructure systems.\nQ. Critical infrastructure, including power grids, water systems, and transportation networks, is increasingly digitized.\nR. A successful cyberattack on one system can cascade through others, potentially paralyzing entire regions.\nS. Governments are investing in cyber resilience strategies, but the sophistication of threats continues to evolve.\n\nThe correct order is:",
    options: ["PRQS", "RSPQ", "QPRS", "SRPQ"],
    correct: 2,
    explanation:
      "Q introduces the digitization of critical infrastructure (opening). P notes 'This vulnerability' being amplified. R describes the cascading effect. S concludes with government response. Flow: Digitization -> Vulnerability -> Cascade risk -> Response.",
    difficulty: "Hard",
  },
  {
    id: 44,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These simulations are becoming so realistic that they raise philosophical questions about the nature of experience itself.\nQ. Virtual reality technology has progressed from a niche entertainment medium to a transformative tool across industries.\nR. In medicine, VR is used for surgical training, pain management, and treatment of phobias and PTSD.\nS. The convergence of VR with haptic feedback and neural interfaces could eventually blur the line between virtual and physical reality.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces VR's progression (opening). R provides medical applications. P describes 'These simulations' becoming realistic. S concludes with future convergence. Flow: VR evolution -> Medical use -> Realism -> Future convergence.",
    difficulty: "Hard",
  },
  {
    id: 45,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The privatization of formerly public services has yielded mixed results across different sectors and countries.\nQ. In some cases, privatization has led to improved efficiency and lower costs for consumers.\nR. In others, it has resulted in reduced access, higher prices, and diminished service quality for vulnerable populations.\nS. The debate ultimately centers on whether essential services should be governed by market logic or public interest principles.\n\nThe correct order is:",
    options: ["QRPS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces privatization's mixed results (opening). Q presents positive outcomes. R presents negative outcomes with 'In others'. S concludes with the central debate. Flow: Mixed results -> Positives -> Negatives -> Core debate.",
    difficulty: "Hard",
  },
  {
    id: 46,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This asymmetry in negotiating power has led to calls for stronger international labor standards and enforcement mechanisms.\nQ. Global supply chains have created complex networks where multinational corporations outsource production to countries with lower labor costs.\nR. Workers in these supply chains often face exploitative conditions, including low wages, excessive hours, and unsafe environments.\nS. Consumer awareness campaigns and ethical certification programs represent market-based attempts to address these injustices.\n\nThe correct order is:",
    options: ["QRPS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces global supply chains (opening). R describes worker conditions in 'these supply chains'. P follows with 'This asymmetry' and calls for standards. S concludes with market-based responses to 'these injustices'. Flow: Supply chains -> Worker exploitation -> Calls for standards -> Market responses.",
    difficulty: "Hard",
  },
  {
    id: 47,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Neuroplasticity research has demonstrated that the brain continues to form new neural connections throughout life.\nQ. This finding overturned the long-held belief that the adult brain was essentially fixed and unchangeable.\nR. The implications for rehabilitation after brain injury are profound, as targeted therapies can help rewire damaged neural pathways.\nS. Furthermore, understanding neuroplasticity has informed educational practices designed to optimize learning at every age.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces neuroplasticity research (opening). Q describes 'This finding' overturning old beliefs. R discusses rehabilitation implications. S adds educational implications with 'Furthermore'. Flow: Discovery -> Paradigm change -> Medical implications -> Educational implications.",
    difficulty: "Hard",
  },
  {
    id: 48,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resulting monocultures, while efficient in the short term, are ecologically fragile and vulnerable to pest outbreaks.\nQ. Industrial agriculture has dramatically increased food production over the past century through mechanization and chemical inputs.\nR. Agroecological approaches that mimic natural ecosystems are being proposed as sustainable alternatives.\nS. These alternative methods aim to maintain productivity while enhancing biodiversity and soil health.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces industrial agriculture (opening). P describes 'The resulting monocultures'. R proposes alternatives. S describes 'These alternative methods'. Flow: Industrial farming -> Monoculture problems -> Alternatives proposed -> Alternative goals.",
    difficulty: "Hard",
  },
  {
    id: 49,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Stoic philosophy, originating in ancient Greece, emphasized the importance of reason, virtue, and acceptance of what cannot be controlled.\nQ. The Stoic concept of focusing on one's sphere of influence resonates strongly with modern cognitive behavioral therapy.\nR. Contemporary interest in Stoicism has surged, driven partly by its applicability to the stresses of modern life.\nS. This philosophical revival demonstrates how ancient wisdom can remain relevant across millennia.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces Stoic philosophy (opening). Q connects Stoicism to CBT. R describes contemporary interest. S concludes with 'This philosophical revival'. Flow: Origin -> Modern parallel -> Current surge -> Timeless relevance.",
    difficulty: "Hard",
  },
  {
    id: 50,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The unequal distribution of vaccine access between wealthy and developing nations highlighted existing global health disparities.\nQ. The COVID-19 pandemic exposed fundamental weaknesses in global public health preparedness.\nR. International cooperation frameworks proved inadequate for coordinating a unified response to the crisis.\nS. Strengthening the World Health Organization's mandate and funding has become a central issue in post-pandemic global health governance.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the pandemic exposing weaknesses (opening). R describes inadequate cooperation. P highlights vaccine inequality. S concludes with WHO reform as a central issue. Flow: Exposed weaknesses -> Cooperation failure -> Vaccine inequality -> Reform agenda.",
    difficulty: "Hard",
  },
  {
    id: 51,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This paradox, known as the Fermi Paradox, has generated numerous hypotheses ranging from the mundane to the extraordinary.\nQ. Given the vast number of stars and potentially habitable planets, the absence of detectable extraterrestrial civilizations is puzzling.\nR. The Drake Equation provides a framework for estimating the number of communicative civilizations in our galaxy.\nS. Some scientists suggest that advanced civilizations may deliberately avoid contact, while others propose that interstellar travel is simply impractical.\n\nThe correct order is:",
    options: ["RQPS", "PRQS", "QRPS", "SRPQ"],
    correct: 0,
    explanation:
      "R introduces the Drake Equation (opening). Q describes the puzzling absence. P names 'This paradox' as the Fermi Paradox. S concludes with various hypotheses. Flow: Framework -> Puzzle -> Named paradox -> Hypotheses.",
    difficulty: "Very Hard",
  },
  {
    id: 52,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The implications of Bell's theorem extend beyond physics to fundamental questions about the nature of reality and causation.\nQ. Quantum entanglement, where particles remain correlated regardless of distance, appears to violate the principle of locality.\nR. Bell's theorem provided a way to experimentally test whether quantum mechanics or local hidden variable theories correctly describe nature.\nS. Subsequent experiments have consistently supported quantum mechanics, suggesting that the universe is fundamentally non-local.\n\nThe correct order is:",
    options: ["PRQS", "QRSP", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces quantum entanglement (opening). R describes Bell's theorem as a test. S reports experimental results. P concludes with broader implications. Flow: Phenomenon -> Test -> Results -> Implications.",
    difficulty: "Very Hard",
  },
  {
    id: 53,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This reconceptualization has profound implications for criminal justice, as it suggests that punitive approaches may be less effective than therapeutic ones.\nQ. The neuroscience of addiction has fundamentally altered our understanding of substance use disorders.\nR. Brain imaging studies have demonstrated that addiction involves changes in neural circuits related to reward, motivation, and self-control.\nS. These findings support the classification of addiction as a chronic brain disease rather than a moral failing.\n\nThe correct order is:",
    options: ["PRQS", "QRSP", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces neuroscience of addiction (opening). R provides brain imaging evidence. S describes 'These findings' supporting disease classification. P concludes with 'This reconceptualization' and its criminal justice implications. Flow: Neuroscience -> Evidence -> Classification -> Justice implications.",
    difficulty: "Very Hard",
  },
  {
    id: 54,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The mathematics of chaos theory has found applications in fields as diverse as meteorology, ecology, and financial markets.\nQ. Deterministic chaos demonstrates that simple nonlinear systems can produce behavior that appears random.\nR. The so-called butterfly effect illustrates how infinitesimal changes in initial conditions can lead to vastly different outcomes.\nS. This sensitivity to initial conditions fundamentally limits the possibility of long-term prediction in chaotic systems.\n\nThe correct order is:",
    options: ["PRQS", "QRSP", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces deterministic chaos (opening). R describes the butterfly effect. S explains 'This sensitivity' and its implications for prediction. P concludes with applications of chaos theory. Flow: Concept -> Illustration -> Limitation -> Applications.",
    difficulty: "Very Hard",
  },
  {
    id: 55,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Furthermore, the concept of informed consent becomes problematic when the long-term consequences of genetic modifications are unknown.\nQ. The prospect of germline gene editing, which would make heritable changes to human DNA, raises unprecedented ethical challenges.\nR. While somatic gene therapy affects only the individual patient, germline modifications would affect all subsequent generations.\nS. The international scientific community remains deeply divided on whether to impose a moratorium on germline editing research.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces germline gene editing (opening). R contrasts somatic and germline therapy. P adds consent concerns with 'Furthermore'. S concludes with the divided scientific community. Flow: Challenge introduced -> Generational impact -> Consent issues -> Scientific debate.",
    difficulty: "Very Hard",
  },
  {
    id: 56,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Central bank digital currencies represent a potential paradigm shift in monetary policy and financial system architecture.\nQ. Unlike decentralized cryptocurrencies, CBDCs would be issued and regulated by central banks.\nR. This centralized control could enhance monetary policy transmission but raises concerns about financial surveillance.\nS. The design choices made in implementing CBDCs will have far-reaching consequences for privacy, financial inclusion, and monetary sovereignty.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces CBDCs (opening). Q differentiates them from cryptocurrencies. R discusses 'This centralized control' and its trade-offs. S concludes with far-reaching design implications. Flow: Introduction -> Distinction -> Trade-offs -> Design consequences.",
    difficulty: "Very Hard",
  },
  {
    id: 57,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The observer effect in quantum mechanics, where measurement alters the state of a system, has epistemological implications that extend far beyond physics.\nQ. In the social sciences, the Hawthorne effect similarly demonstrates that observation can change the behavior being studied.\nR. These parallels suggest that the notion of objective, observer-independent knowledge may be fundamentally problematic.\nS. Constructivist epistemology builds on this insight, arguing that knowledge is always co-constructed by the observer and the observed.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the quantum observer effect (opening). Q draws a parallel in social sciences with 'similarly'. R synthesizes 'These parallels'. S concludes with constructivist epistemology building on 'this insight'. Flow: Physics -> Social science parallel -> Synthesis -> Philosophical framework.",
    difficulty: "Very Hard",
  },
  {
    id: 58,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The philosophical zombie thought experiment asks whether it is conceivable that a being could be physically identical to a human but lack subjective experience.\nQ. If such a being is conceivable, it would suggest that consciousness cannot be fully explained by physical properties alone.\nR. This argument has been central to the debate between physicalism and property dualism in philosophy of mind.\nS. Critics respond that conceivability does not entail possibility, and that our intuitions about consciousness may be unreliable.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the philosophical zombie thought experiment (opening). Q explores the implication using 'such a being'. R places 'This argument' in the broader debate. S presents the critics' response. Flow: Thought experiment -> Implication -> Debate context -> Criticism.",
    difficulty: "Very Hard",
  },
  {
    id: 59,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resulting concentration of economic power in a few technology platforms has been compared to the monopolistic practices of the Gilded Age.\nQ. Platform capitalism describes the economic model in which digital platforms extract value by mediating interactions between users.\nR. Unlike traditional monopolies, platform monopolies are built on network effects that make them increasingly difficult to displace.\nS. Antitrust frameworks developed for industrial-era monopolies may be inadequate for addressing the unique dynamics of platform power.\n\nThe correct order is:",
    options: ["QPRS", "PRQS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "Q introduces platform capitalism (opening). P describes 'The resulting concentration'. R distinguishes platform monopolies. S concludes with antitrust inadequacy. Flow: Definition -> Power concentration -> Unique characteristics -> Regulatory challenges.",
    difficulty: "Very Hard",
  },
  {
    id: 60,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The thermodynamic concept of entropy, while originating in physics, has been applied metaphorically to information theory, ecology, and social systems.\nQ. In information theory, Shannon entropy measures the uncertainty or information content of a message.\nR. Critics argue that such cross-disciplinary applications risk oversimplification and category errors.\nS. Nevertheless, the underlying principle that systems tend toward disorder without energy input provides a powerful unifying framework.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces entropy's cross-disciplinary application (opening). Q gives the information theory example. R presents critics' concerns about 'such cross-disciplinary applications'. S counters with 'Nevertheless'. Flow: Concept -> Application -> Criticism -> Defense.",
    difficulty: "Very Hard",
  },
  {
    id: 61,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These cascading trophic effects, known as trophic cascades, demonstrate the interconnectedness of ecosystem components.\nQ. The reintroduction of wolves to Yellowstone National Park in 1995 produced unexpected ecological changes.\nR. The wolves reduced elk populations, which allowed overgrazed vegetation to recover along riverbanks.\nS. The restored vegetation stabilized riverbanks, reduced erosion, and even altered the physical course of rivers.\n\nThe correct order is:",
    options: ["PRQS", "QRSP", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces wolf reintroduction (opening). R describes the first effect on elk and vegetation. S continues the cascade with river effects. P concludes by naming 'These cascading trophic effects'. Flow: Reintroduction -> First effects -> Further cascade -> Named concept.",
    difficulty: "Very Hard",
  },
  {
    id: 62,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The measurement problem in quantum mechanics remains unresolved despite nearly a century of theoretical and experimental investigation.\nQ. Various interpretations, including the Copenhagen, many-worlds, and decoherence-based approaches, offer competing explanations.\nR. Each interpretation makes identical empirical predictions, making it impossible to distinguish between them through experiment alone.\nS. This situation is unusual in science, where competing theories are typically resolved by empirical evidence.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the measurement problem (opening). Q lists competing interpretations. R notes identical empirical predictions. S concludes with 'This situation' being unusual in science. Flow: Problem -> Interpretations -> Indistinguishability -> Unusual nature.",
    difficulty: "Very Hard",
  },
  {
    id: 63,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This recursive capacity for self-reference is what distinguishes human cognition from even the most sophisticated AI systems.\nQ. Metacognition, or thinking about thinking, represents one of the most complex capacities of the human mind.\nR. The ability to monitor, evaluate, and regulate one's own cognitive processes enables adaptive learning and decision-making.\nS. Interestingly, metacognitive ability varies significantly among individuals and can be improved through targeted training.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces metacognition (opening). R describes its capabilities. P identifies 'This recursive capacity' as distinctly human. S concludes with variation and trainability. Flow: Concept -> Capabilities -> Unique to humans -> Individual differences.",
    difficulty: "Very Hard",
  },
  {
    id: 64,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The anthropic principle in cosmology observes that the fundamental constants of the universe appear finely tuned for the existence of life.\nQ. If any of several physical constants were slightly different, the formation of stars, planets, and complex chemistry would be impossible.\nR. Some physicists invoke the multiverse hypothesis, suggesting that our universe is one of countless others with different constants.\nS. Critics argue that the multiverse hypothesis is unfalsifiable and therefore falls outside the domain of empirical science.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the anthropic principle (opening). Q elaborates on fine-tuning. R presents the multiverse hypothesis as an explanation. S provides criticism of 'the multiverse hypothesis'. Flow: Principle -> Evidence -> Hypothesis -> Criticism.",
    difficulty: "Very Hard",
  },
  {
    id: 65,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Moreover, the commodification of attention through algorithmic content curation has transformed users into products rather than customers.\nQ. The attention economy, in which human attention is treated as a scarce resource, has reshaped media, advertising, and technology design.\nR. This shift has been linked to rising rates of anxiety, depression, and attention disorders, particularly among young people.\nS. Calls for a 'right to attention' or 'cognitive liberty' represent emerging responses to these challenges.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the attention economy (opening). P adds the commodification aspect with 'Moreover'. R links 'This shift' to mental health effects. S concludes with emerging responses to 'these challenges'. Flow: Attention economy -> Commodification -> Health effects -> Policy responses.",
    difficulty: "Very Hard",
  },
  {
    id: 66,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The mathematical framework of game theory has been applied to evolutionary biology to explain the emergence of cooperative behavior.\nQ. Evolutionary game theory demonstrates that cooperation can evolve even among selfish agents under certain conditions.\nR. The iterated prisoner's dilemma shows that strategies based on reciprocity, such as tit-for-tat, can outperform purely selfish strategies.\nS. These findings challenge the popular misconception that evolution exclusively favors ruthless competition.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces game theory in evolutionary biology (opening). Q describes what evolutionary game theory demonstrates. R provides a specific example with the prisoner's dilemma. S concludes with 'These findings' challenging misconceptions. Flow: Framework -> Key finding -> Specific example -> Broader implication.",
    difficulty: "Very Hard",
  },
  {
    id: 67,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Ship of Theseus paradox asks whether an object that has had all of its components replaced remains fundamentally the same object.\nQ. This ancient thought experiment has modern relevance in discussions about personal identity, corporate continuity, and even digital preservation.\nR. If every cell in a human body is replaced over time, the question of what constitutes personal identity becomes genuinely perplexing.\nS. Various philosophical traditions have offered different resolutions, but none has achieved universal acceptance.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Ship of Theseus (opening). Q expands 'This ancient thought experiment' to modern relevance. R applies it to personal identity. S concludes with attempted philosophical resolutions. Flow: Paradox -> Modern relevance -> Personal identity -> Philosophical attempts.",
    difficulty: "Very Hard",
  },
  {
    id: 68,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Synthetic biology aims to engineer biological systems with novel functions not found in nature.\nQ. The field combines principles from engineering, genetics, and computer science to design and construct new biological parts.\nR. Potential applications include biosensors for environmental monitoring, engineered microbes for drug production, and biological computing.\nS. The dual-use nature of this technology, however, raises biosecurity concerns that existing governance frameworks may be unprepared to address.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces synthetic biology (opening). Q describes the interdisciplinary approach. R lists potential applications. S concludes with biosecurity concerns about 'this technology'. Flow: Goal -> Approach -> Applications -> Security concerns.",
    difficulty: "Very Hard",
  },
  {
    id: 69,
    question:
      "Arrange the following sentences in the correct order:\n\nP. This paradox has been linked to the proliferation of choices in consumer markets, career paths, and lifestyle decisions.\nQ. The paradox of choice, articulated by psychologist Barry Schwartz, posits that an excess of options can lead to decision paralysis and reduced satisfaction.\nR. When faced with too many alternatives, individuals may experience anxiety, regret, and a diminished sense of well-being.\nS. Simplification strategies, including default options and curated recommendations, have been proposed as interventions to mitigate these effects.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the paradox of choice (opening). R describes the psychological effects. P connects 'This paradox' to various domains. S concludes with simplification strategies for 'these effects'. Flow: Concept -> Effects -> Where it applies -> Interventions.",
    difficulty: "Very Hard",
  },
  {
    id: 70,
    question:
      "Arrange the following sentences in the correct order:\n\nP. De-extinction efforts have focused on species like the woolly mammoth, passenger pigeon, and Tasmanian tiger.\nQ. Advances in genomics and cloning technology have made the de-extinction of extinct species a theoretical possibility.\nR. Critics argue that de-extinction resources would be better spent on conserving currently endangered species.\nS. Moreover, reintroducing long-extinct species into modern ecosystems could have unpredictable ecological consequences.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces de-extinction as a possibility (opening). P specifies target species. R presents the resource allocation criticism. S adds ecological concerns with 'Moreover'. Flow: Possibility -> Specific targets -> Resource criticism -> Ecological concern.",
    difficulty: "Very Hard",
  },
  {
    id: 71,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The phenomenology of time perception reveals that subjective experience of duration is highly variable and context-dependent.\nQ. Neuroscientific research has identified multiple brain regions involved in time perception, suggesting there is no single internal clock.\nR. Emotions, attention, and cognitive load all significantly affect how long a given interval feels.\nS. Understanding these mechanisms has practical applications in interface design, therapy, and the study of neurological disorders.\n\nThe correct order is:",
    options: ["PQRS", "PRQS", "RSPQ", "QRPS"],
    correct: 1,
    explanation:
      "P introduces time perception phenomenology (opening). R describes factors affecting duration perception. Q provides neuroscientific evidence. S concludes with practical applications of 'these mechanisms'. Flow: Subjective experience -> Influencing factors -> Brain science -> Applications.",
    difficulty: "Very Hard",
  },
  {
    id: 72,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The precautionary principle holds that if an action raises threats of harm, precautionary measures should be taken even in the absence of full scientific certainty.\nQ. Critics argue that this principle, if applied too broadly, could stifle innovation and economic development.\nR. Proponents counter that the asymmetric nature of catastrophic risks justifies erring on the side of caution.\nS. The tension between these positions is central to policy debates on emerging technologies, from genetic engineering to geoengineering.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the precautionary principle (opening). Q presents critics' view of 'this principle'. R offers the counterargument with 'Proponents counter'. S concludes with the tension between 'these positions'. Flow: Principle -> Criticism -> Counter -> Policy debate.",
    difficulty: "Very Hard",
  },
  {
    id: 73,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Sapir-Whorf hypothesis proposes that the structure of a language influences its speakers' cognition and worldview.\nQ. The strong version of this hypothesis, linguistic determinism, has been largely discredited by cross-cultural studies.\nR. However, the weak version, linguistic relativity, continues to find support in research on color perception, spatial reasoning, and temporal conceptualization.\nS. These findings suggest that while language does not determine thought, it may subtly shape certain cognitive processes.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces the Sapir-Whorf hypothesis (opening). Q discusses the strong version. R contrasts with the weak version using 'However'. S synthesizes 'These findings'. Flow: Hypothesis -> Strong version rejected -> Weak version supported -> Synthesis.",
    difficulty: "Very Hard",
  },
  {
    id: 74,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Ocean thermal energy conversion exploits the temperature difference between warm surface water and cold deep water to generate electricity.\nQ. The technology has been theoretically viable since the late 19th century but has struggled to achieve commercial-scale deployment.\nR. Recent advances in materials science and heat exchange technology have renewed interest in OTEC as a baseload renewable energy source.\nS. Unlike solar and wind, OTEC can provide constant power output, making it particularly attractive for tropical island nations.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces OTEC technology (opening). Q provides historical context. R describes recent advances. S highlights the unique advantage with 'Unlike solar and wind'. Flow: What it is -> History -> Recent progress -> Unique advantage.",
    difficulty: "Very Hard",
  },
  {
    id: 75,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Godel's incompleteness theorems demonstrated that any sufficiently powerful formal system contains true statements that cannot be proven within the system.\nQ. These theorems had profound implications not only for mathematics but also for philosophy and computer science.\nR. Alan Turing later showed that Godel's results implied fundamental limitations on what machines can compute.\nS. The connection between incompleteness and uncomputability remains a cornerstone of theoretical computer science.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces Godel's incompleteness theorems (opening). Q describes 'These theorems' and their implications. R connects to Turing's work. S concludes with the enduring connection. Flow: Theorems -> Broad implications -> Turing's extension -> Lasting significance.",
    difficulty: "Very Hard",
  },
  {
    id: 76,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Bioluminescence, the production of light by living organisms, serves multiple ecological functions including predation, defense, and communication.\nQ. In the deep ocean, where sunlight cannot penetrate, bioluminescence is the primary source of visible light.\nR. Scientists are now harnessing bioluminescent proteins for medical imaging, environmental monitoring, and even architectural lighting.\nS. The green fluorescent protein, originally isolated from jellyfish, earned its discoverers the Nobel Prize in Chemistry in 2008.\n\nThe correct order is:",
    options: ["PQSR", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces bioluminescence (opening). Q describes its deep-ocean role. S provides a specific scientific milestone. R concludes with current applications. Flow: Concept -> Ecological role -> Scientific breakthrough -> Applications.",
    difficulty: "Very Hard",
  },
  {
    id: 77,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The trolley problem, a classic thought experiment in ethics, reveals deep disagreements about the foundations of moral reasoning.\nQ. Utilitarians argue that diverting the trolley to kill one person instead of five maximizes overall welfare.\nR. Deontologists counter that actively causing someone's death violates an absolute moral duty, regardless of the consequences.\nS. Neuroimaging studies have shown that these competing moral intuitions engage different brain regions, suggesting a biological basis for moral pluralism.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the trolley problem (opening). Q presents the utilitarian view. R provides the deontological counter. S concludes with neuroimaging evidence about 'these competing moral intuitions'. Flow: Problem -> Utilitarian view -> Deontological view -> Neuroscience evidence.",
    difficulty: "Very Hard",
  },
  {
    id: 78,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The resource curse, also known as the paradox of plenty, describes the tendency for resource-rich countries to experience slower economic growth.\nQ. Several mechanisms have been proposed to explain this counterintuitive phenomenon, including Dutch Disease and institutional decay.\nR. Countries dependent on resource extraction often develop weak institutions, corruption, and authoritarian governance.\nS. Diversification of the economy and transparent management of resource revenues are widely recommended as countermeasures.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the resource curse (opening). Q explains 'this counterintuitive phenomenon'. R describes the institutional consequences. S concludes with recommended countermeasures. Flow: Paradox -> Explanations -> Consequences -> Solutions.",
    difficulty: "Very Hard",
  },
  {
    id: 79,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Symbiogenesis, the theory that eukaryotic cells originated through the merging of separate prokaryotic organisms, was initially dismissed by the scientific mainstream.\nQ. Lynn Margulis championed this theory for decades before it gained widespread acceptance.\nR. The discovery that mitochondria and chloroplasts contain their own DNA provided compelling evidence for the endosymbiotic origin of these organelles.\nS. Today, symbiogenesis is recognized as one of the most important mechanisms of evolutionary innovation.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces symbiogenesis and its initial rejection (opening). Q describes Margulis championing 'this theory'. R provides DNA evidence. S concludes with current recognition using 'Today'. Flow: Theory and rejection -> Champion -> Evidence -> Acceptance.",
    difficulty: "Very Hard",
  },
  {
    id: 80,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Dunning-Kruger effect describes the cognitive bias whereby individuals with limited knowledge overestimate their own competence.\nQ. Conversely, highly skilled individuals tend to underestimate their abilities relative to others.\nR. This asymmetric pattern of miscalibration has implications for education, workplace management, and public discourse.\nS. Understanding this bias is particularly important in the age of social media, where uninformed opinions can gain widespread traction.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces the Dunning-Kruger effect (opening). Q adds the converse pattern. R discusses 'This asymmetric pattern' and its implications. S concludes with modern relevance of 'this bias'. Flow: Effect -> Converse -> Implications -> Modern relevance.",
    difficulty: "Very Hard",
  },
  {
    id: 81,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These primordial gravitational waves, if detected, would provide direct evidence of the inflationary epoch.\nQ. Cosmic inflation theory posits that the universe underwent exponential expansion in the first fraction of a second after the Big Bang.\nR. The theory predicts the existence of gravitational waves generated during this rapid expansion.\nS. Several experiments, including those measuring the cosmic microwave background polarization, are actively searching for this signature.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces cosmic inflation theory (opening). R describes predicted gravitational waves from 'this rapid expansion'. P identifies 'These primordial gravitational waves' and their evidential value. S concludes with active searches for 'this signature'. Flow: Theory -> Prediction -> Evidence value -> Search efforts.",
    difficulty: "Very Hard",
  },
  {
    id: 82,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Rawls' 'veil of ignorance' thought experiment asks individuals to design a just society without knowing their own position within it.\nQ. The philosophy of distributive justice examines how societies should allocate resources, opportunities, and burdens among their members.\nR. Nozick's libertarian response argues that any distribution arising from voluntary exchanges is inherently just, regardless of its outcome.\nS. This fundamental disagreement between Rawlsian and Nozickian frameworks continues to shape contemporary debates about taxation and welfare.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces distributive justice (opening). P presents Rawls' approach. R offers Nozick's libertarian response. S concludes with 'This fundamental disagreement'. Flow: Field -> Rawls -> Nozick -> Ongoing debate.",
    difficulty: "Very Hard",
  },
  {
    id: 83,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The holographic principle, derived from black hole thermodynamics, suggests that all information contained within a volume of space can be represented on its boundary.\nQ. If correct, this principle would imply that our three-dimensional experience of reality is a projection from a two-dimensional surface.\nR. String theory and the AdS/CFT correspondence have provided theoretical support for the holographic principle.\nS. Experimental verification remains elusive, but the principle has profoundly influenced theoretical physics and our understanding of space, time, and information.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the holographic principle (opening). Q explores 'this principle' and its implications. R provides theoretical support. S concludes with the status of verification. Flow: Principle -> Implication -> Theoretical support -> Current status.",
    difficulty: "Very Hard",
  },
  {
    id: 84,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The emergence of antibiotic-resistant superbugs has been called one of the greatest threats to global public health in the 21st century.\nQ. Phage therapy, which uses bacteriophages to target specific bacteria, is being revisited as a potential alternative to traditional antibiotics.\nR. This approach, widely used in Eastern Europe for decades, had been largely ignored in Western medicine.\nS. As conventional antibiotics lose effectiveness, phage therapy's ability to co-evolve with bacterial targets makes it an increasingly attractive option.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "QRPS"],
    correct: 1,
    explanation:
      "P introduces the superbug threat (opening). Q introduces phage therapy as an alternative. R provides historical context of 'This approach'. S concludes with phage therapy's advantage as antibiotics fail. Flow: Threat -> Alternative -> History -> Growing relevance.",
    difficulty: "Very Hard",
  },
  {
    id: 85,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Mirror neurons fire both when an individual performs an action and when they observe the same action performed by another.\nQ. The discovery of mirror neurons in the primate brain has generated significant interest in neuroscience and psychology.\nR. Some researchers have proposed that mirror neurons form the neural basis for empathy, imitation, and language acquisition.\nS. However, the extent of their role in human cognition remains contested, with critics arguing that the evidence has been over-interpreted.\n\nThe correct order is:",
    options: ["PRQS", "QPRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces the discovery of mirror neurons (opening). P explains how they function. R presents proposed roles. S contrasts with 'However' and the contested nature. Flow: Discovery -> Function -> Proposed roles -> Debate.",
    difficulty: "Very Hard",
  },
  {
    id: 86,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Geopolitical competition over Arctic resources and shipping routes has intensified as polar ice retreats.\nQ. The Arctic region is warming at nearly four times the global average rate.\nR. This accelerated warming is causing permafrost thaw, ice sheet loss, and dramatic changes to Arctic ecosystems.\nS. The governance of the Arctic, currently managed through the Arctic Council, faces unprecedented challenges as competing national interests collide.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces Arctic warming (opening). R describes 'This accelerated warming' and its effects. P discusses geopolitical competition. S concludes with governance challenges. Flow: Warming -> Effects -> Geopolitics -> Governance.",
    difficulty: "Very Hard",
  },
  {
    id: 87,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Optogenetics allows scientists to control the activity of specific neurons using light-sensitive proteins.\nQ. This technique has revolutionized neuroscience by enabling precise manipulation of neural circuits in living organisms.\nR. By activating or silencing targeted neurons, researchers can establish causal relationships between neural activity and behavior.\nS. The development of optogenetics earned Karl Deisseroth recognition as one of the most influential neuroscientists of his generation.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces optogenetics (opening). Q describes 'This technique' and its revolutionary impact. R elaborates on the methodology. S concludes with recognition for its developer. Flow: Technology -> Impact -> How it works -> Recognition.",
    difficulty: "Very Hard",
  },
  {
    id: 88,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The simulation hypothesis, popularized by philosopher Nick Bostrom, proposes that our reality might be a computer simulation run by an advanced civilization.\nQ. Bostrom's trilemma argues that at least one of three propositions must be true: civilizations go extinct before reaching simulation capability, advanced civilizations choose not to run simulations, or we are almost certainly living in a simulation.\nR. While the hypothesis cannot currently be tested empirically, it has stimulated serious philosophical discussion about the nature of reality.\nS. Some physicists have suggested that certain features of quantum mechanics, such as quantization, could be interpreted as evidence of computational constraints.\n\nThe correct order is:",
    options: ["PRQS", "PQSR", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the simulation hypothesis (opening). Q presents Bostrom's trilemma. S suggests possible physical evidence. R concludes with the untestable but philosophically stimulating nature. Flow: Hypothesis -> Trilemma -> Possible evidence -> Philosophical status.",
    difficulty: "Very Hard",
  },
  {
    id: 89,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The tragedy of the anticommons occurs when multiple parties hold rights that allow them to exclude others, resulting in underutilization of a resource.\nQ. In biomedical research, overlapping patent claims on gene sequences and research tools have created thickets that impede scientific progress.\nR. This concept, the mirror image of the tragedy of the commons, was first articulated by legal scholar Michael Heller.\nS. Patent pooling and compulsory licensing have been proposed as mechanisms to overcome these anticommons problems.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "PQRS"],
    correct: 0,
    explanation:
      "P introduces the anticommons concept (opening). R identifies 'This concept' and its originator. Q provides a biomedical example. S concludes with proposed solutions to 'these anticommons problems'. Flow: Concept -> Originator -> Example -> Solutions.",
    difficulty: "Very Hard",
  },
  {
    id: 90,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The concept of the Anthropocene proposes that human activity has become the dominant influence on Earth's geology and ecosystems.\nQ. Geologists debate whether the Anthropocene should be formally recognized as a new geological epoch.\nR. Proposed markers include radioactive isotopes from nuclear testing, plastic deposits in sediment, and changes in atmospheric composition.\nS. Regardless of the formal geological designation, the concept has powerfully reframed how we understand humanity's relationship with the planet.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces the Anthropocene concept (opening). Q discusses the debate about formal recognition. R provides proposed markers. S concludes with the concept's broader significance 'Regardless of' formal designation. Flow: Concept -> Debate -> Evidence markers -> Broader significance.",
    difficulty: "Very Hard",
  },
  {
    id: 91,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The economics of attention has revealed that in information-rich environments, the scarce resource is not information but the human capacity to process it.\nQ. Herbert Simon first articulated this insight in 1971, observing that a wealth of information creates a poverty of attention.\nR. The design of modern digital platforms exploits this scarcity through techniques such as variable reward schedules and infinite scrolling.\nS. A growing body of research suggests that these design patterns are associated with addictive behaviors and diminished cognitive performance.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the economics of attention (opening). Q provides Simon's foundational insight with 'this insight'. R describes platform exploitation of 'this scarcity'. S concludes with research on 'these design patterns'. Flow: Concept -> Historical origin -> Modern exploitation -> Research findings.",
    difficulty: "Very Hard",
  },
  {
    id: 92,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Mycelial networks in forests, sometimes called the 'wood wide web', facilitate the transfer of nutrients and chemical signals between trees.\nQ. Research has shown that mature trees can supply carbon to seedlings through these fungal networks, effectively nurturing the next generation.\nR. These findings challenge the prevailing view of forests as collections of competing individuals and suggest a more cooperative model.\nS. The implications for forestry management are significant, as clear-cutting disrupts these networks and may impair forest regeneration.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces mycelial networks (opening). Q provides research evidence about 'these fungal networks'. R discusses 'These findings' and their challenge to prevailing views. S concludes with forestry management implications. Flow: Networks -> Evidence -> Paradigm challenge -> Management implications.",
    difficulty: "Very Hard",
  },
  {
    id: 93,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Jevons paradox observes that technological improvements in resource efficiency often lead to increased total consumption rather than conservation.\nQ. William Stanley Jevons first noted this pattern in 1865 regarding coal consumption in England.\nR. As steam engines became more efficient, coal became cheaper per unit of useful work, leading to dramatically increased overall coal use.\nS. This paradox has important implications for modern environmental policy, as efficiency gains alone may be insufficient to reduce total resource consumption.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "PQRS"],
    correct: 3,
    explanation:
      "P introduces the Jevons paradox (opening). Q provides historical context. R illustrates with the coal example. S concludes with 'This paradox' and modern policy implications. Flow: Paradox -> Historical origin -> Illustration -> Modern implications.",
    difficulty: "Very Hard",
  },
  {
    id: 94,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Dark matter, which does not emit or absorb light, is estimated to constitute approximately 27 percent of the universe's total mass-energy content.\nQ. Its existence is inferred from gravitational effects on visible matter, such as the rotation curves of galaxies.\nR. Despite decades of research, the fundamental nature of dark matter particles remains unknown.\nS. Proposed candidates include weakly interacting massive particles, axions, and sterile neutrinos, each requiring different detection strategies.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces dark matter (opening). Q explains how 'Its existence' is inferred. R states the fundamental mystery. S lists proposed candidates. Flow: What it is -> Evidence -> Mystery -> Candidate particles.",
    difficulty: "Very Hard",
  },
  {
    id: 95,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The moral licensing effect occurs when performing a virtuous act subsequently gives people psychological permission to behave less virtuously.\nQ. Studies have shown that individuals who express egalitarian views in one context may subsequently exhibit more biased behavior.\nR. This pattern suggests that moral behavior is not simply the result of stable character traits but is influenced by a psychological balancing mechanism.\nS. Understanding moral licensing has implications for the design of corporate ethics programs and public health campaigns.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces moral licensing (opening). Q provides specific evidence. R interprets 'This pattern'. S concludes with practical implications of understanding the effect. Flow: Effect -> Evidence -> Interpretation -> Implications.",
    difficulty: "Very Hard",
  },
  {
    id: 96,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Bayesian reasoning provides a mathematical framework for updating beliefs in light of new evidence.\nQ. Despite its mathematical elegance, human cognition systematically deviates from Bayesian norms in predictable ways.\nR. Base rate neglect, confirmation bias, and anchoring effects all represent departures from optimal Bayesian updating.\nS. Understanding these cognitive biases through the lens of Bayesian theory has enriched both cognitive science and behavioral economics.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "PQRS", "SRPQ"],
    correct: 2,
    explanation:
      "P introduces Bayesian reasoning (opening). Q notes human deviation from Bayesian norms. R lists specific biases. S concludes with the value of understanding 'these cognitive biases'. Flow: Framework -> Human deviation -> Specific biases -> Scientific value.",
    difficulty: "Very Hard",
  },
  {
    id: 97,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The Mpemba effect, the counterintuitive observation that hot water can freeze faster than cold water under certain conditions, has puzzled scientists for decades.\nQ. Various explanations have been proposed, including evaporation, convection currents, dissolved gas effects, and supercooling.\nR. No single mechanism has been universally accepted, and the effect's very existence has been questioned by some researchers.\nS. The controversy illustrates how even seemingly simple physical phenomena can resist definitive explanation.\n\nThe correct order is:",
    options: ["PQRS", "QRPS", "RSPQ", "SRPQ"],
    correct: 0,
    explanation:
      "P introduces the Mpemba effect (opening). Q lists proposed explanations. R notes the lack of consensus. S concludes with the broader lesson about 'seemingly simple physical phenomena'. Flow: Phenomenon -> Explanations -> No consensus -> Broader lesson.",
    difficulty: "Very Hard",
  },
  {
    id: 98,
    question:
      "Arrange the following sentences in the correct order:\n\nP. Emergent properties are characteristics of complex systems that cannot be predicted from the properties of their individual components alone.\nQ. Consciousness arising from neural activity, wetness arising from water molecules, and market behavior arising from individual transactions are all examples of emergence.\nR. The concept of emergence challenges reductionist approaches that seek to explain complex phenomena solely in terms of their constituent parts.\nS. Whether emergence represents a genuine ontological feature of reality or merely an epistemic limitation remains a matter of philosophical debate.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces emergent properties (opening). Q provides examples. R describes the challenge to reductionism. S concludes with the philosophical debate about emergence's nature. Flow: Definition -> Examples -> Challenge to reductionism -> Philosophical debate.",
    difficulty: "Very Hard",
  },
  {
    id: 99,
    question:
      "Arrange the following sentences in the correct order:\n\nP. The concept of the Overton window describes the range of policies that are considered politically acceptable at any given time.\nQ. Political movements often succeed not by winning individual arguments but by gradually shifting the Overton window.\nR. What was once considered radical can become mainstream through persistent advocacy, media coverage, and cultural change.\nS. This framework helps explain how societies undergo dramatic shifts in values and policy, sometimes within a single generation.\n\nThe correct order is:",
    options: ["PRQS", "PQRS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "P introduces the Overton window (opening). Q describes how movements shift it. R elaborates on the radical-to-mainstream process. S concludes with 'This framework' explaining societal shifts. Flow: Concept -> How it shifts -> Mechanism -> Explanatory power.",
    difficulty: "Very Hard",
  },
  {
    id: 100,
    question:
      "Arrange the following sentences in the correct order:\n\nP. These programs must balance the preservation of cultural heritage with the adoption of modern vocabulary for science, technology, and governance.\nQ. Language policy in multilingual nations presents unique challenges for education, governance, and national identity.\nR. India, with its 22 scheduled languages and hundreds of dialects, exemplifies the complexity of designing equitable language policy.\nS. The three-language formula adopted in Indian education represents an attempt to balance national unity, regional identity, and global competitiveness.\n\nThe correct order is:",
    options: ["PRQS", "QRPS", "RSPQ", "SRPQ"],
    correct: 1,
    explanation:
      "Q introduces language policy challenges (opening). R provides India as an example of the complexity. P describes 'These programs' and their balancing act. S concludes with India's specific three-language formula. Flow: Challenge -> India as example -> Balancing act -> Specific policy.",
    difficulty: "Very Hard",
  },
];
