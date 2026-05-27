import type { WritingLesson, LinkingWordCategory, WritingBandDescriptor } from '../../types';

export const writingBandDescriptors: WritingBandDescriptor[] = [
  {
    criterion: 'Task Achievement / Response',
    band9: 'Fully addresses all parts of the task. Presents a fully developed position with relevant, extended and well-supported ideas.',
    band8: 'Sufficiently addresses all parts of the task. Presents, extends and supports main ideas but there may be a tendency to over-generalise.',
    band7: 'Addresses all parts of the task. Presents a clear position throughout the response. Presents, extends and supports main ideas, but there may be a lack of focus and precision.',
    band6: 'Addresses all parts of the task although some parts may be more fully covered than others. Presents a relevant position although the conclusions may become unclear.',
  },
  {
    criterion: 'Coherence & Cohesion',
    band9: 'Uses cohesion in such a way that it attracts no attention. Skilfully manages paragraphing.',
    band8: 'Sequences information and ideas logically. Manages all aspects of cohesion well. Uses paragraphing sufficiently and appropriately.',
    band7: 'Logically organises information and ideas; there is clear progression throughout. Uses a range of cohesive devices appropriately although there may be some under-/over-use.',
    band6: 'Arranges information and ideas coherently and there is a clear overall progression. Uses cohesive devices effectively, but cohesion within and/or between sentences may be faulty or mechanical.',
  },
  {
    criterion: 'Lexical Resource',
    band9: 'Uses a wide range of vocabulary with very natural and sophisticated control of lexical features.',
    band8: 'Uses a wide range of vocabulary fluently and flexibly to convey precise meanings. Skilfully uses uncommon lexical items but there may be occasional inaccuracies in word choice and collocation.',
    band7: 'Uses a sufficient range of vocabulary to allow some flexibility and precision. Uses less common lexical items with some awareness of style and collocation.',
    band6: 'Uses an adequate range of vocabulary for the task. Attempts to use less common vocabulary but with some inaccuracy.',
  },
  {
    criterion: 'Grammatical Range & Accuracy',
    band9: 'Uses a wide range of structures with full flexibility and accuracy; rare minor errors occur only as "slips".',
    band8: 'Uses a wide range of structures. The majority of sentences are error-free. Makes only very occasional errors or inappropriacies.',
    band7: 'Uses a variety of complex structures. Produces frequent error-free sentences. Has good control of grammar and punctuation but may make a few errors.',
    band6: 'Uses a mix of simple and complex sentence forms. Makes some errors in grammar and punctuation but they rarely reduce communication.',
  },
];

export const linkingWords: LinkingWordCategory[] = [
  {
    category: 'Adding Information',
    words: ['Furthermore', 'Moreover', 'In addition', 'Additionally', 'Not only… but also', 'What is more', 'As well as this', 'Besides'],
  },
  {
    category: 'Contrasting / Concession',
    words: ['However', 'Nevertheless', 'On the other hand', 'Whereas', 'While', 'Although', 'Even though', 'Despite', 'In spite of', 'Yet', 'Though', 'Conversely', 'Then again'],
  },
  {
    category: 'Giving Examples',
    words: ['For example', 'For instance', 'Such as', 'Particularly', 'Specifically', 'In particular', 'To illustrate', 'Including'],
  },
  {
    category: 'Cause & Effect',
    words: ['Therefore', 'As a result', 'Consequently', 'Hence', 'Thus', 'Due to', 'Owing to', 'This leads to', 'This results in', 'Because of this'],
  },
  {
    category: 'Conceding a Point',
    words: ['Admittedly', 'It is true that', 'Granted', 'Of course', 'Certainly', 'While it is true that'],
  },
  {
    category: 'Concluding',
    words: ['In conclusion', 'To conclude', 'To sum up', 'In summary', 'Overall', 'Taking everything into account', 'All things considered'],
  },
  {
    category: 'Comparing',
    words: ['Similarly', 'Likewise', 'In the same way', 'Equally', 'By comparison', 'In comparison'],
  },
  {
    category: 'Sequencing (Writing Task 1)',
    words: ['First', 'Firstly', 'Initially', 'Second', 'Subsequently', 'Following this', 'After that', 'Finally', 'Eventually', 'In the end'],
  },
];

export const writingLessons: WritingLesson[] = [
  {
    id: 'wl1',
    task: 'task2',
    questionType: 'Opinion / Agree or Disagree',
    title: 'Task 2: Opinion Essays — Agree or Disagree',
    description: 'You are asked to give your opinion on a statement and whether you agree or disagree. You must state your position clearly and support it with logical arguments and examples.',
    structure: [
      {
        step: 1,
        name: 'Introduction',
        description: 'Paraphrase the question, then give your overall opinion (thesis statement). Do NOT copy the question word for word.',
        example: 'Question: "Zoos are outdated institutions that should be abolished." To what extent do you agree?\n\nIntroduction: Although zoos have traditionally served as centres of entertainment and education, I strongly believe that they are fundamentally incompatible with modern standards of animal welfare and should, therefore, be phased out.',
        linkingPhrases: ['Although…, I strongly believe that…', 'While it is true that…, I would argue that…', 'Despite the fact that…, it is my view that…'],
      },
      {
        step: 2,
        name: 'Body Paragraph 1 — Main Argument',
        description: 'Introduce your first and STRONGEST argument. Develop it with an explanation, then support it with a specific example.',
        example: 'To begin with, keeping wild animals in captivity causes severe psychological harm. Animals that are naturally migratory or territorial — elephants, polar bears, and great apes, for instance — experience significant stress when confined to small enclosures. This often results in zoochosis, a condition characterised by repetitive, abnormal behaviours such as pacing or rocking. A 2003 study published in Nature found that captive elephants lived, on average, just 17 years — far fewer than their wild counterparts, who typically live 56 years.',
        linkingPhrases: ['To begin with,', 'First and foremost,', 'The primary reason is that…', 'One significant argument is that…'],
      },
      {
        step: 3,
        name: 'Body Paragraph 2 — Second Argument',
        description: 'Introduce your second argument. You can also include a counter-argument and refute it.',
        example: 'Proponents of zoos frequently cite their role in conservation as justification for their continued existence. Admittedly, some zoo-based breeding programmes have achieved remarkable results — the Arabian Oryx was reintroduced to the wild thanks to coordinated zoo efforts. However, this argument does not outweigh the ethical concerns. The vast majority of animals held in zoos today are not endangered, and resources could be more effectively invested in protecting natural habitats.',
        linkingPhrases: ['Proponents argue that…', 'Admittedly…, however…', 'While it is true that…, this does not necessarily mean…', 'Nevertheless,'],
      },
      {
        step: 4,
        name: 'Conclusion',
        description: 'Summarise your main points and restate your opinion using different words. Do NOT introduce new ideas. Add a recommendation or prediction if appropriate.',
        example: 'In conclusion, while zoos may have played a valuable role in raising public awareness of wildlife in the past, I firmly believe that their negative impact on animal wellbeing makes them unjustifiable in the modern era. Instead, I would advocate for the expansion of protected natural reserves and virtual wildlife experiences as more ethical and sustainable alternatives.',
        linkingPhrases: ['In conclusion,', 'To conclude,', 'Taking everything into account,', 'All things considered,'],
      },
    ],
    templates: [
      {
        name: 'Full Agree / Disagree Template',
        template: `[Introduction — Paraphrase + thesis]
Although [general acknowledgment of the issue], I [strongly agree/disagree] that [your position].

[Body 1 — First argument]
[Transition]. The [first/primary/most compelling] reason is that [argument]. [Explanation]. For instance, [specific example]. [Link back to thesis].

[Body 2 — Second argument / Counter-argument + refutation]
[Transition]. [Supporters/Opponents] of this view argue that [counter-argument]. [Concession phrase], this [argument]. However, [your refutation]. [Explain why your view is stronger].

[Conclusion — Summarise + restate]
In conclusion, [brief summary of main points]. Therefore, I [restate position in different words]. [Optional: prediction or recommendation].`,
        notes: 'Aim for 260–290 words. Use 4 paragraphs. Spend ~40 minutes on Task 2.',
      },
      {
        name: 'Advantages & Disadvantages Template',
        template: `[Introduction]
[Paraphrase topic]. This essay will examine both the benefits and drawbacks of [topic] before reaching a conclusion.

[Body 1 — Advantages]
There are several significant advantages to [topic]. First and foremost, [advantage 1 + explanation + example]. Furthermore, [advantage 2 + explanation].

[Body 2 — Disadvantages]
On the other hand, [topic] also has notable disadvantages. The most significant is [disadvantage 1 + explanation + example]. In addition, [disadvantage 2 + explanation].

[Conclusion]
In conclusion, while [topic] offers [main benefit], the [main drawback] cannot be ignored. Overall, [your balanced conclusion or recommendation].`,
        notes: 'Use when the question says "Discuss the advantages and disadvantages." Give roughly equal space to both sides.',
      },
      {
        name: 'Discuss Both Views + Give Opinion Template',
        template: `[Introduction]
[Paraphrase]. While some people believe [View A], others argue that [View B]. This essay will examine both perspectives before [stating your opinion].

[Body 1 — View A]
Those who believe [View A] argue that [reason]. [Explanation + Example]. As a result, [conclusion for this view].

[Body 2 — View B + Your Opinion]
On the other hand, those who support [View B] contend that [reason]. [Explanation + Example]. Personally, I am more persuaded by this view because [your reason].

[Conclusion]
To conclude, [summary of both views]. In my opinion, [restate your final position clearly].`,
        notes: 'Make sure your opinion appears BOTH in the introduction and conclusion. Don\'t sit on the fence.',
      },
    ],
    linkingWords: linkingWords,
    sampleQuestion: 'Zoos play an important role in protecting endangered species. To what extent do you agree or disagree?',
    sampleEssay: {
      question: 'Zoos play an important role in protecting endangered species. To what extent do you agree or disagree?',
      band6: `Zoos are very important for animals. Many animals are endangered and zoos help them. In zoos, scientists can breed animals and help populations to grow. For example, the panda is an endangered animal and zoos help pandas to have babies and survive.

However, zoos also have problems. Animals in zoos cannot live naturally. They cannot hunt their food or live in their natural home. This makes animals unhappy and unhealthy. For example, elephants in zoos often walk in circles because they are stressed.

In conclusion, I think zoos are both good and bad. They help some endangered species but they also harm animals. I think we need zoos but also we need to make them better for animals.`,
      band7: `While zoos have long been criticised for keeping animals in unnatural conditions, I believe they continue to play a significant role in conservation efforts, particularly for endangered species.

The most compelling argument in favour of zoos is their contribution to captive breeding programmes. Species such as the Arabian Oryx and the California Condor have been saved from extinction through coordinated zoo-based breeding initiatives. Without these programmes, these animals might have disappeared entirely. Furthermore, the genetic material and expertise developed in zoos can be used to support reintroduction projects in the wild.

That said, critics rightly point out that zoos cannot fully replicate natural habitats, and the stress of captivity can lead to abnormal behaviour and shortened lifespans. Modern zoos are aware of this and invest heavily in habitat enrichment, but there are clear limitations.

Overall, while zoos are far from perfect, I believe they serve an important conservation function that would be difficult to replace. The key is continuous improvement in animal welfare standards.`,
      band8: `Although zoos have historically attracted controversy, I strongly believe that — when properly regulated — they represent an indispensable tool in the global effort to protect biodiversity.

The most persuasive case for zoos lies in their track record of saving species from extinction. The Arabian Oryx, the black-footed ferret, and the California Condor all owe their survival, in part, to captive breeding programmes coordinated between zoos worldwide. These are not isolated success stories; they represent decades of scientific expertise, genetic management, and international cooperation. Without zoos, such coordinated efforts would be virtually impossible.

Moreover, modern zoological institutions bear little resemblance to their Victorian predecessors. Leading zoos now dedicate the majority of their resources to conservation research, habitat restoration, and environmental education. The Durrell Wildlife Conservation Trust in Jersey, for instance, has reintroduced over 20 species to their native habitats. To dismiss such institutions as mere entertainment venues is to misrepresent their purpose fundamentally.

Admittedly, the criticism that captivity causes psychological harm to animals has merit. It is true that highly mobile species — particularly elephants and great apes — often display signs of distress in enclosures. However, this concern argues for stricter welfare standards and more naturalistic enclosures, not for the wholesale abolition of zoos.

In conclusion, while imperfect, zoos remain one of our most powerful weapons in the fight against extinction. Rather than abolishing them, I would advocate for stronger international regulation and investment in animal welfare research.`,
      examinerComment: 'Band 8 features: sophisticated vocabulary (indispensable, biodiversity, precedors), specific examples with proper names and facts, nuanced argument that concedes a point and refutes it, and a varied sentence structure throughout.',
    },
    bandDescriptors: writingBandDescriptors,
    commonMistakes: [
      'Copying the question word for word in the introduction',
      'Writing only 200 words — Task 2 requires minimum 250',
      'Not giving a clear opinion / sitting on the fence when a clear opinion is required',
      'Having only one body paragraph',
      'Using the same linking words repeatedly: "In addition… In addition… In addition…"',
      'Making grammatical errors in the first sentence — it sets a bad impression',
      'Not using specific examples — abstract arguments score lower',
      'Introducing new ideas in the conclusion',
    ],
    tips: [
      'Spend 5 minutes planning before you write — it saves time in the long run',
      'Task 2 is worth MORE marks than Task 1 — spend 40 minutes on it',
      'Aim for 260–290 words — not too short, not excessively long',
      'Vary your sentence structure: simple + compound + complex',
      'Use at least 2–3 advanced collocations per paragraph',
      'End every body paragraph with a sentence that links back to your thesis',
    ],
  },
  {
    id: 'wl2',
    task: 'task2',
    questionType: 'Predicting the Future',
    title: 'Task 2: Question Type — Predicting',
    description: 'Some Task 2 questions ask you to predict what will happen in the future. You should use appropriate future language and structures.',
    structure: [
      {
        step: 1,
        name: 'Opening Predicting Phrase',
        description: 'Begin your prediction with a strong, appropriate opener.',
        example: 'Certainly I\'m sure that most people would agree that there will be a number of major changes related to this…\nI\'m sure that in years to come we will see a number of major changes related to this…\nI reckon that in the not so distant future there are going to be a few imminent changes with regard to…\nI imagine that in the near future, b some major changes with regard to…',
        linkingPhrases: ['Certainly I\'m sure…', 'I imagine that…', 'I reckon that…', 'It seems highly likely that…', 'There is every reason to believe that…'],
      },
    ],
    templates: [
      {
        name: 'Future Prediction Sentence Starters',
        template: `Certainly, I'm sure that most people would agree that there will be a number of major changes related to this…
I'm sure that in years to come we will see a number of major changes related to this…
I reckon that in the not-so-distant future there are going to be a few imminent changes with regard to…
I imagine that in the near future, we will see some major changes with regard to…`,
        notes: 'Use a variety of future structures: will, going to, likely to, bound to, predicted to, supposed to.',
      },
    ],
    linkingWords: linkingWords,
    sampleQuestion: 'How do you think family structures will change in your country over the next 50 years?',
    sampleEssay: {
      question: 'How do you think family structures will change in your country over the next 50 years?',
      band7: `I believe that family structures in my country will undergo significant transformation over the coming decades, driven primarily by changing social values, economic pressures, and advances in technology.

Firstly, it seems highly likely that the nuclear family model will continue to decline. As housing costs rise and career opportunities require greater geographical mobility, young people are increasingly delaying marriage and choosing to live independently for longer. This trend, already visible in many urban areas, is predicted to intensify.

Furthermore, I imagine that alternative family structures — single-parent families, same-sex couples with children, and multi-generational households — will become far more common and socially accepted. Economic necessity, in particular, is likely to drive a revival of multi-generational living arrangements, as elderly care costs continue to rise.

In conclusion, I am certain that family structures will become more diverse and flexible in the next 50 years, reflecting broader changes in society's values and economic realities.`,
      band8: '',
    },
    bandDescriptors: writingBandDescriptors,
    commonMistakes: [
      'Using only "will" for all future predictions — vary with: going to, likely to, bound to, predicted to',
      'Forgetting to justify predictions with reasons and examples',
      'Making predictions that are too vague: "Things will change" — be specific',
    ],
    tips: [
      'Mix future tenses: will, going to, is likely to, is predicted to, is expected to, is bound to, is about to',
      'Support predictions with current trends as evidence',
      'Use hedging language: probably, likely, possibly, it is conceivable that',
    ],
  },
];
