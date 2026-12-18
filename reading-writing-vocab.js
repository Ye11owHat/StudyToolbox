const cards = [
  {
    word: "Contend",
    sentenceParts: ["The scientist ", "contends", " that climate patterns have changed significantly over the past century."],
    definition: "Argues or maintains that something is true."
  },
  {
    word: "Contend",
    sentenceParts: ["Several historians ", "contend", " that economic inequality contributed to the revolution."],
    definition: "Assert or claim a particular position."
  },
  {
    word: "Contend",
    sentenceParts: ["The two researchers ", "contend", " for recognition after publishing competing discoveries."],
    definition: "Compete or struggle against someone for something."
  },
  {
    word: "Proclaim",
    sentenceParts: ["The president ", "proclaimed", " the new legislation a major achievement."],
    definition: "Declared something publicly or officially."
  },
  {
    word: "Proclaim",
    sentenceParts: ["The artist's paintings ", "proclaim", " her admiration for nature."],
    definition: "Express or communicate something clearly and confidently."
  },
  {
    word: "Proclaim",
    sentenceParts: ["The town ", "proclaimed", " the day a national holiday."],
    definition: "Officially announced or established something."
  },
  {
    word: "Allege",
    sentenceParts: ["The journalist ", "alleged", " that the company had concealed important financial information."],
    definition: "Claimed that something happened without necessarily providing proof."
  },
  {
    word: "Allege",
    sentenceParts: ["Several residents ", "allege", " that the factory has polluted the nearby river."],
    definition: "Assert that someone has committed an action, often something improper."
  },
  {
    word: "Allege",
    sentenceParts: ["The report ", "alleges", " widespread misconduct within the organization."],
    definition: "Makes an accusation or unproven claim."
  },
  {
    word: "Postulate",
    sentenceParts: ["The philosopher ", "postulated", " that human behavior is largely influenced by experience."],
    definition: "Proposed an idea as a basis for reasoning."
  },
  {
    word: "Postulate",
    sentenceParts: ["Scientists ", "postulate", " that certain organisms evolved to survive extreme temperatures."],
    definition: "Suggested a theory or explanation that requires further investigation."
  },
  {
    word: "Postulate",
    sentenceParts: ["The mathematical proof begins by ", "postulating", " that all three angles are equal."],
    definition: "Assumes something to be true as a starting point."
  },
  {
    word: "Substantiate",
    sentenceParts: ["The researcher provided several studies to ", "substantiate", " her argument."],
    definition: "Support a claim with evidence."
  },
  {
    word: "Substantiate",
    sentenceParts: ["The journalist could not ", "substantiate", " the allegations against the politician."],
    definition: "Prove that a claim is supported by reliable information."
  },
  {
    word: "Substantiate",
    sentenceParts: ["Historical documents ", "substantiate", " the belief that the settlement existed centuries ago."],
    definition: "Confirm the validity of something through evidence."
  },
  {
    word: "Corroborate",
    sentenceParts: ["Additional witnesses ", "corroborated", " the detective's account of the incident."],
    definition: "Confirmed a statement by providing supporting evidence."
  },
  {
    word: "Corroborate",
    sentenceParts: ["The newly discovered documents ", "corroborate", " the historian's theory."],
    definition: "Strengthen an existing claim with independent evidence."
  },
  {
    word: "Corroborate",
    sentenceParts: ["Several independent experiments ", "corroborated", " the original findings."],
    definition: "Verified that previous results were accurate."
  },
  {
    word: "Rebut",
    sentenceParts: ["The attorney ", "rebutted", " the accusation by presenting evidence that contradicted the witness."],
    definition: "Argued against a claim by providing opposing evidence."
  },
  {
    word: "Rebut",
    sentenceParts: ["The scientist ", "rebutted", " the criticism of her research during the conference."],
    definition: "Responded to criticism with a counterargument."
  },
  {
    word: "Rebut",
    sentenceParts: ["The author ", "rebuts", " the assumption that technological progress always benefits society."],
    definition: "Challenges an established belief through reasoning."
  },
  {
    word: "Concede",
    sentenceParts: ["After reviewing the evidence, the researcher ", "conceded", " that her original hypothesis was incorrect."],
    definition: "Admitted that something was true despite previously disagreeing."
  },
  {
    word: "Concede",
    sentenceParts: ["The politician ", "conceded", " that the proposed policy had several disadvantages."],
    definition: "Acknowledged a weakness or unfavorable fact."
  },
  {
    word: "Concede",
    sentenceParts: ["The opposing team ", "conceded", " victory after realizing that the competition was over."],
    definition: "Admitted defeat or surrendered."
  },
  {
    word: "Reconcile",
    sentenceParts: ["The historian attempted to ", "reconcile", " two conflicting accounts of the battle."],
    definition: "Make two opposing accounts or ideas compatible."
  },
  {
    word: "Reconcile",
    sentenceParts: ["The scientist struggled to ", "reconcile", " her experimental results with the existing theory."],
    definition: "Resolve a contradiction between pieces of information."
  },
  {
    word: "Reconcile",
    sentenceParts: ["The siblings ", "reconciled", " after years of disagreement."],
    definition: "Restore a friendly relationship after conflict."
  },
  {
    word: "Wane",
    sentenceParts: ["Public interest in the political controversy began to ", "wane", " after several months."],
    definition: "Gradually decrease or become weaker."
  },
  {
    word: "Wane",
    sentenceParts: ["The moon's visible surface began to ", "wane", " as it entered its next phase."],
    definition: "Gradually decrease in size or visibility."
  },
  {
    word: "Wane",
    sentenceParts: ["Her enthusiasm for the project ", "waned", " when progress became increasingly difficult."],
    definition: "Slowly diminish in intensity."
  },
  {
    word: "Ameliorate",
    sentenceParts: ["The government introduced reforms to ", "ameliorate", " the living conditions of impoverished communities."],
    definition: "Improve an unpleasant or difficult situation."
  },
  {
    word: "Ameliorate",
    sentenceParts: ["New medical treatments may ", "ameliorate", " the symptoms of certain illnesses."],
    definition: "Make a condition less severe."
  },
  {
    word: "Ameliorate",
    sentenceParts: ["The organization established educational programs to ", "ameliorate", " the effects of poverty."],
    definition: "Improve circumstances that are unfavorable."
  },
  {
    word: "Perpetuate",
    sentenceParts: ["The inaccurate textbook ", "perpetuates", " several misconceptions about ancient civilizations."],
    definition: "Causes an incorrect belief to continue."
  },
  {
    word: "Perpetuate",
    sentenceParts: ["Certain traditions ", "perpetuate", " social inequalities across generations."],
    definition: "Allow something, especially a harmful practice, to continue."
  },
  {
    word: "Perpetuate",
    sentenceParts: ["The constant repetition of the story ", "perpetuated", " its popularity."],
    definition: "Maintains or prolongs something over time."
  },
  {
    word: "Impede",
    sentenceParts: ["Heavy rainfall ", "impeded", " the construction workers' progress."],
    definition: "Hindered or slowed down progress."
  },
  {
    word: "Impede",
    sentenceParts: ["A lack of funding may ", "impede", " scientific research."],
    definition: "Make an activity more difficult to accomplish."
  },
  {
    word: "Impede",
    sentenceParts: ["Language barriers can ", "impede", " communication between individuals."],
    definition: "Obstruct or interfere with something."
  },
  {
    word: "Preclude",
    sentenceParts: ["The lack of reliable evidence ", "precludes", " researchers from reaching a definitive conclusion."],
    definition: "Makes something impossible or prevents it from happening."
  },
  {
    word: "Preclude",
    sentenceParts: ["His prior commitments ", "precluded", " him from attending the conference."],
    definition: "Prevented someone from participating."
  },
  {
    word: "Preclude",
    sentenceParts: ["The contract ", "precludes", " either party from sharing confidential information."],
    definition: "Formally prohibits an action."
  },
  {
    word: "Yield",
    sentenceParts: ["The agricultural land ", "yields", " enough crops to support several communities."],
    definition: "Produces or provides something."
  },
  {
    word: "Yield",
    sentenceParts: ["After several hours of negotiation, the company ", "yielded", " to the employees' demands."],
    definition: "Surrendered or gave in to pressure."
  },
  {
    word: "Yield",
    sentenceParts: ["The driver ", "yielded", " to pedestrians crossing the street."],
    definition: "Gave another person the right to proceed first."
  },
  {
    word: "Ample",
    sentenceParts: ["The researcher collected ", "ample", " evidence to support her conclusion."],
    definition: "More than enough; sufficient in quantity."
  },
  {
    word: "Ample",
    sentenceParts: ["The spacious library provides ", "ample", " room for students to study."],
    definition: "Abundant or plentiful."
  },
  {
    word: "Ample",
    sentenceParts: ["The students had ", "ample", " time to complete their assignments."],
    definition: "An adequate or generous amount of something."
  },
  {
    word: "Marginal",
    sentenceParts: ["The new treatment produced only ", "marginal", " improvements in the patients' conditions."],
    definition: "Small or relatively insignificant."
  },
  {
    word: "Marginal",
    sentenceParts: ["The company experienced a ", "marginal", " increase in annual revenue."],
    definition: "A slight change rather than a substantial one."
  },
  {
    word: "Marginal",
    sentenceParts: ["Researchers studied the ", "marginal", " effects of increasing the temperature by one degree."],
    definition: "Relating to a small additional change or difference."
  },
  {
    word: "Ubiquitous",
    sentenceParts: ["Smartphones have become ", "ubiquitous", " in modern society."],
    definition: "Present or found almost everywhere."
  },
  {
    word: "Ubiquitous",
    sentenceParts: ["Advertisements for the product are ", "ubiquitous", " throughout the city."],
    definition: "Extremely widespread and commonly encountered."
  },
  {
    word: "Ubiquitous",
    sentenceParts: ["The influence of social media is ", "ubiquitous", " among contemporary communication platforms."],
    definition: "Existing across nearly all parts of a particular environment."
  },
  {
    word: "Innate",
    sentenceParts: ["Some researchers believe humans possess an ", "innate", " ability to recognize certain facial expressions."],
    definition: "Natural or present from birth rather than learned."
  },
  {
    word: "Innate",
    sentenceParts: ["Her ", "innate", " curiosity encouraged her to investigate unfamiliar subjects."],
    definition: "An inherent characteristic or natural quality."
  },
  {
    word: "Innate",
    sentenceParts: ["Scientists examined whether the animals possessed an ", "innate", " fear of predators."],
    definition: "An instinctive response that does not require prior experience."
  },
  {
    word: "Integral",
    sentenceParts: ["Mathematics is an ", "integral", " component of modern scientific research."],
    definition: "Essential or necessary to something."
  },
  {
    word: "Integral",
    sentenceParts: ["The historian considered the economic system ", "integral", " to understanding the civilization."],
    definition: "Fundamentally important to the whole."
  },
  {
    word: "Integral",
    sentenceParts: ["Public transportation plays an ", "integral", " role in the city's infrastructure."],
    definition: "An indispensable part of a larger system."
  },
  {
    word: "Anomalous",
    sentenceParts: ["The scientist noticed an ", "anomalous", " result that differed significantly from the other experiments."],
    definition: "Unusual or inconsistent with what is expected."
  },
  {
    word: "Anomalous",
    sentenceParts: ["The unusually warm winter was considered ", "anomalous", " for the region."],
    definition: "Deviating from the normal pattern."
  },
  {
    word: "Anomalous",
    sentenceParts: ["Researchers investigated the ", "anomalous", " behavior of the newly discovered species."],
    definition: "Exhibiting characteristics that are abnormal or unexpected."
  },
  {
    word: "Volatile",
    sentenceParts: ["The country's ", "volatile", " political environment discouraged foreign investment."],
    definition: "Unstable and likely to change suddenly."
  },
  {
    word: "Volatile",
    sentenceParts: ["The chemical is ", "volatile", " and evaporates rapidly at room temperature."],
    definition: "Easily converted into vapor."
  },
  {
    word: "Volatile",
    sentenceParts: ["His ", "volatile", " temperament made disagreements difficult to resolve."],
    definition: "Unpredictable and prone to sudden emotional changes."
  },
  {
    word: "Implicit",
    sentenceParts: ["The author's ", "implicit", " criticism of the government becomes apparent through the novel's events."],
    definition: "Suggested indirectly rather than directly stated."
  },
  {
    word: "Implicit",
    sentenceParts: ["The agreement contained an ", "implicit", " understanding that both parties would cooperate."],
    definition: "Understood without being explicitly expressed."
  },
  {
    word: "Implicit",
    sentenceParts: ["The professor's instructions carried an ", "implicit", " expectation of independent research."],
    definition: "Communicated indirectly but understood from the circumstances."
  },
  {
    word: "Abstract",
    sentenceParts: ["Justice is an ", "abstract", " concept that can be interpreted differently across cultures."],
    definition: "Existing as an idea rather than a physical object."
  },
  {
    word: "Abstract",
    sentenceParts: ["The professor struggled to explain the ", "abstract", " principles of quantum mechanics."],
    definition: "Theoretical and difficult to understand through physical examples."
  },
  {
    word: "Abstract",
    sentenceParts: ["The artist created an ", "abstract", " painting that did not represent recognizable objects."],
    definition: "Art that emphasizes shapes, colors, and forms rather than realistic representations."
  },
  {
    word: "Empirical",
    sentenceParts: ["The researchers relied on ", "empirical", " evidence rather than personal opinions."],
    definition: "Based on observations or experiments."
  },
  {
    word: "Empirical",
    sentenceParts: ["", "Empirical", " studies demonstrated that the new teaching method improved student performance."],
    definition: "Supported by information collected through actual investigation."
  },
  {
    word: "Empirical",
    sentenceParts: ["The theory lacked ", "empirical", " support because no experiments had tested it."],
    definition: "Grounded in measurable or observable evidence."
  },
  {
    word: "Tenable",
    sentenceParts: ["The historian's explanation remained ", "tenable", " despite several competing theories."],
    definition: "Reasonable and capable of being defended."
  },
  {
    word: "Tenable",
    sentenceParts: ["Without additional evidence, the scientist's hypothesis was no longer ", "tenable", "."],
    definition: "Able to withstand criticism or scrutiny."
  },
  {
    word: "Tenable",
    sentenceParts: ["The attorney presented a ", "tenable", " interpretation of the law."],
    definition: "Legally or logically defensible."
  },
  {
    word: "Tentative",
    sentenceParts: ["The researchers reached a ", "tentative", " conclusion based on their preliminary findings."],
    definition: "Not yet certain or final."
  },
  {
    word: "Tentative",
    sentenceParts: ["The committee established a ", "tentative", " schedule for the upcoming conference."],
    definition: "Subject to future changes."
  },
  {
    word: "Tentative",
    sentenceParts: ["She offered a ", "tentative", " explanation because the available evidence was incomplete."],
    definition: "Cautious or uncertain rather than definitive."
  },
  {
    word: "Comprehensive",
    sentenceParts: ["The textbook provides a ", "comprehensive", " explanation of the American Revolution."],
    definition: "Thorough and covering nearly every important aspect."
  },
  {
    word: "Comprehensive",
    sentenceParts: ["The investigation included a ", "comprehensive", " review of the company's financial records."],
    definition: "Extensive and complete in its examination."
  },
  {
    word: "Comprehensive",
    sentenceParts: ["The government introduced a ", "comprehensive", " plan to address environmental concerns."],
    definition: "Covering multiple related issues or components."
  },
  {
    word: "Exhaustive",
    sentenceParts: ["The researcher conducted an ", "exhaustive", " investigation of the historical documents."],
    definition: "Extremely thorough and covering all available information."
  },
  {
    word: "Exhaustive",
    sentenceParts: ["The report included an ", "exhaustive", " list of the organization's financial transactions."],
    definition: "Complete and leaving little or nothing out."
  },
  {
    word: "Exhaustive",
    sentenceParts: ["The scientists performed an ", "exhaustive", " analysis of the experimental results."],
    definition: "Examining something in great detail."
  },
  {
    word: "Preliminary",
    sentenceParts: ["", "Preliminary", " research suggested that the treatment could be effective."],
    definition: "Occurring before the main investigation or final conclusion."
  },
  {
    word: "Preliminary",
    sentenceParts: ["The committee released ", "preliminary", " findings before publishing its complete report."],
    definition: "Initial and subject to further examination."
  },
  {
    word: "Preliminary",
    sentenceParts: ["The ", "preliminary", " meeting established the objectives for the larger conference."],
    definition: "Serving as a preparation for something more important."
  },
  {
    word: "Subsequent",
    sentenceParts: ["The ", "subsequent", " investigation revealed several inconsistencies in the original report."],
    definition: "Occurring after something else."
  },
  {
    word: "Subsequent",
    sentenceParts: ["The country experienced significant economic growth in the ", "subsequent", " decades."],
    definition: "Following an earlier event in time."
  },
  {
    word: "Subsequent",
    sentenceParts: ["Her ", "subsequent", " publications expanded upon the theories introduced in her first book."],
    definition: "Later developments or events that follow an initial occurrence."
  },
  {
    word: "Paradigm",
    sentenceParts: ["The discovery introduced a new ", "paradigm", " for understanding the origins of the universe."],
    definition: "A model or framework that shapes how something is understood."
  },
  {
    word: "Paradigm",
    sentenceParts: ["The scientist challenged the traditional ", "paradigm", " of biological classification."],
    definition: "An established way of thinking about a subject."
  },
  {
    word: "Paradigm",
    sentenceParts: ["The industrial revolution created a ", "paradigm", " shift in manufacturing."],
    definition: "A fundamental change in an accepted model or system."
  },
  {
    word: "Premise",
    sentenceParts: ["The argument rests on the ", "premise", " that education improves economic opportunity."],
    definition: "A foundational assumption on which an argument is based."
  },
  {
    word: "Premise",
    sentenceParts: ["The novel explores the ", "premise", " that technological advancement does not necessarily produce happiness."],
    definition: "An underlying idea that establishes the basis of a discussion."
  },
  {
    word: "Premise",
    sentenceParts: ["The researcher rejected the ", "premise", " that all individuals respond identically to environmental changes."],
    definition: "A proposition assumed or proposed as the starting point of reasoning."
  },
  {
    word: "Methodology",
    sentenceParts: ["The researcher explained the ", "methodology", " used to collect and analyze the data."],
    definition: "The system of methods used in an investigation."
  },
  {
    word: "Methodology",
    sentenceParts: ["The study's ", "methodology", " was criticized because it relied on a limited sample."],
    definition: "The overall approach and procedures used to conduct research."
  },
  {
    word: "Methodology",
    sentenceParts: ["The historian adopted a new ", "methodology", " for interpreting ancient manuscripts."],
    definition: "A particular framework of techniques for examining information."
  },
  {
    word: "Underscore",
    sentenceParts: ["The study's findings ", "underscore", " the importance of early childhood education."],
    definition: "Emphasize or highlight the importance of something."
  },
  {
    word: "Underscore",
    sentenceParts: ["The author's repeated references to isolation ", "underscore", " the protagonist's loneliness."],
    definition: "Draw attention to an important theme or characteristic."
  },
  {
    word: "Underscore",
    sentenceParts: ["The recent economic crisis ", "underscores", " the need for financial stability."],
    definition: "Demonstrate or reinforce the significance of something."
  },
  {
    word: "Elucidate",
    sentenceParts: ["The professor used several diagrams to ", "elucidate", " the complicated scientific theory."],
    definition: "Make something easier to understand by explaining it clearly."
  },
  {
    word: "Elucidate",
    sentenceParts: ["The historian's latest publication ", "elucidates", " the political circumstances surrounding the revolution."],
    definition: "Clarify a complicated subject through explanation."
  },
  {
    word: "Elucidate",
    sentenceParts: ["Additional research may ", "elucidate", " the relationship between the two variables."],
    definition: "Reveal or explain something that was previously unclear."
  },
  {
    word: "Elude",
    sentenceParts: ["Despite years of research, the exact cause of the disease continues to ", "elude", " scientists."],
    definition: "Remain difficult to discover or understand."
  },
  {
    word: "Elude",
    sentenceParts: ["The escaped prisoner ", "eluded", " authorities for several months."],
    definition: "Successfully avoided being captured."
  },
  {
    word: "Elude",
    sentenceParts: ["The meaning of the author's final passage ", "eluded", " many readers."],
    definition: "Escaped someone's understanding or comprehension."
  },
  {
    word: "Exemplify",
    sentenceParts: ["The scientist's dedication ", "exemplifies", " the importance of intellectual curiosity."],
    definition: "Serves as a clear example of a particular quality."
  },
  {
    word: "Exemplify",
    sentenceParts: ["The architecture of the building ", "exemplifies", " the principles of classical design."],
    definition: "Demonstrates or represents an idea particularly well."
  },
  {
    word: "Exemplify",
    sentenceParts: ["Her actions ", "exemplify", " the values of honesty and perseverance."],
    definition: "Provide a concrete illustration of an abstract characteristic."
  },
  {
    word: "Juxtapose",
    sentenceParts: ["The author ", "juxtaposes", " wealth and poverty to emphasize economic inequality."],
    definition: "Places contrasting things side by side to highlight their differences."
  },
  {
    word: "Juxtapose",
    sentenceParts: ["The museum ", "juxtaposed", " ancient sculptures with modern paintings."],
    definition: "Positions different objects together for comparison."
  },
  {
    word: "Juxtapose",
    sentenceParts: ["The documentary ", "juxtaposes", " historical footage with contemporary interviews."],
    definition: "Presents two contrasting forms of information alongside one another."
  },
  {
    word: "Sardonic",
    sentenceParts: ["The author's ", "sardonic", " comments revealed his skepticism toward political leaders."],
    definition: "Expressing cynical or mocking humor."
  },
  {
    word: "Sardonic",
    sentenceParts: ["She responded with a ", "sardonic", " remark about the company's supposedly revolutionary product."],
    definition: "Showing bitter or sarcastic ridicule."
  },
  {
    word: "Sardonic",
    sentenceParts: ["His ", "sardonic", " observations made it clear that he found the proposal ridiculous."],
    definition: "Communicating contempt through dry, mocking humor."
  },
  {
    word: "Solemn",
    sentenceParts: ["The president delivered a ", "solemn", " speech honoring the victims of the tragedy."],
    definition: "Serious and dignified."
  },
  {
    word: "Solemn",
    sentenceParts: ["The students maintained a ", "solemn", " silence during the memorial service."],
    definition: "Characterized by seriousness and respect."
  },
  {
    word: "Solemn",
    sentenceParts: ["The judge made a ", "solemn", " promise to uphold the law."],
    definition: "Deeply serious and formal."
  },
  {
    word: "Ambivalent",
    sentenceParts: ["The researcher remained ", "ambivalent", " about the proposed theory because it had both strengths and weaknesses."],
    definition: "Experiencing conflicting feelings or opinions."
  },
  {
    word: "Ambivalent",
    sentenceParts: ["She felt ", "ambivalent", " about moving abroad despite being excited about the opportunity."],
    definition: "Having both positive and negative feelings toward something."
  },
  {
    word: "Ambivalent",
    sentenceParts: ["The public remained ", "ambivalent", " toward the new policy."],
    definition: "Divided or uncertain in its overall attitude."
  },
  {
    word: "Derisive",
    sentenceParts: ["The critic made a ", "derisive", " comment about the author's unrealistic assumptions."],
    definition: "Expressing ridicule or mockery."
  },
  {
    word: "Derisive",
    sentenceParts: ["The politician dismissed the proposal with a ", "derisive", " laugh."],
    definition: "Showing contempt through mocking behavior."
  },
  {
    word: "Derisive",
    sentenceParts: ["The article adopted a ", "derisive", " tone toward the outdated institution."],
    definition: "Characterized by scornful criticism."
  },
  {
    word: "Contemptuous",
    sentenceParts: ["The aristocrat gave a ", "contemptuous", " response to the concerns of ordinary citizens."],
    definition: "Showing extreme disrespect or disdain."
  },
  {
    word: "Contemptuous",
    sentenceParts: ["The critic was ", "contemptuous", " of the artist's unconventional methods."],
    definition: "Expressing the belief that someone or something is inferior."
  },
  {
    word: "Contemptuous",
    sentenceParts: ["Her ", "contemptuous", " attitude discouraged meaningful discussion."],
    definition: "Demonstrating a lack of respect or regard."
  },
  {
    word: "Rhetorical",
    sentenceParts: ["The speaker used a ", "rhetorical", " question to encourage the audience to reconsider its assumptions."],
    definition: "A question asked to make a point rather than obtain an answer."
  },
  {
    word: "Rhetorical",
    sentenceParts: ["The politician employed ", "rhetorical", " techniques to make his argument more persuasive."],
    definition: "Relating to the effective use of language to influence an audience."
  },
  {
    word: "Rhetorical",
    sentenceParts: ["The author's ", "rhetorical", " strategy relies heavily on repetition and contrast."],
    definition: "A method of using language to communicate or persuade effectively."
  },
  {
    word: "Disdain",
    sentenceParts: ["The professor expressed ", "disdain", " for arguments that lacked credible evidence."],
    definition: "A feeling of strong disrespect or contempt."
  },
  {
    word: "Disdain",
    sentenceParts: ["Her ", "disdain", " for dishonesty influenced the way she conducted her research."],
    definition: "A strong feeling that something is unworthy of respect."
  },
  {
    word: "Disdain",
    sentenceParts: ["The aristocrat treated the workers with obvious ", "disdain", "."],
    definition: "An attitude of superiority and disrespect toward others."
  },
  {
    word: "Allegory",
    sentenceParts: ["The novel functions as an ", "allegory", " for the dangers of political corruption."],
    definition: "A story in which characters and events represent deeper ideas."
  },
  {
    word: "Allegory",
    sentenceParts: ["The author used an ", "allegory", " to criticize the social inequalities of his time."],
    definition: "A symbolic narrative that communicates an underlying message."
  },
  {
    word: "Allegory",
    sentenceParts: ["The painting can be interpreted as an ", "allegory", " of humanity's struggle against nature."],
    definition: "An artistic representation in which symbolic elements express abstract concepts."
  },
  {
    word: "Motif",
    sentenceParts: ["The recurring ", "motif", " of darkness emphasizes the novel's themes of uncertainty and fear."],
    definition: "A repeated element that contributes to a work's meaning."
  },
  {
    word: "Motif",
    sentenceParts: ["References to water serve as a ", "motif", " throughout the author's poetry."],
    definition: "A recurring image or symbol."
  },
  {
    word: "Motif",
    sentenceParts: ["The ", "motif", " of isolation appears repeatedly in the protagonist's conversations and actions."],
    definition: "A repeated theme, image, or idea that reinforces a larger message."
  },
  {
    word: "Diction",
    sentenceParts: ["The author's formal ", "diction", " establishes a serious tone throughout the essay."],
    definition: "The specific words and language choices an author uses."
  },
  {
    word: "Diction",
    sentenceParts: ["The poet's vivid ", "diction", " creates powerful images of the natural world."],
    definition: "Word choice that contributes to the style and effect of writing."
  },
  {
    word: "Diction",
    sentenceParts: ["The politician's simple ", "diction", " made his speech accessible to a broad audience."],
    definition: "The vocabulary and manner of expression used by a speaker or writer."
  },
  {
    word: "Apprehensive",
    sentenceParts: ["The students were ", "apprehensive", " about taking an examination that covered unfamiliar material."],
    definition: "Anxious or worried about something that may happen."
  },
  {
    word: "Apprehensive",
    sentenceParts: ["The scientist was ", "apprehensive", " about publishing findings that contradicted established theories."],
    definition: "Uneasy because of uncertainty or possible consequences."
  },
  {
    word: "Apprehensive",
    sentenceParts: ["Investors remained ", "apprehensive", " about the unstable economic conditions."],
    definition: "Showing concern or nervousness about the future."
  },
  {
    word: "Trepidation",
    sentenceParts: ["The young researcher approached the international conference with ", "trepidation", "."],
    definition: "A feeling of fear or nervous uncertainty."
  },
  {
    word: "Trepidation",
    sentenceParts: ["She accepted the leadership position with some ", "trepidation", " because of its responsibilities."],
    definition: "Anxiety about facing a difficult or unfamiliar situation."
  },
  {
    word: "Trepidation",
    sentenceParts: ["The students entered the unfamiliar laboratory with ", "trepidation", "."],
    definition: "Hesitation caused by apprehension or fear."
  },
  {
    word: "Reticent",
    sentenceParts: ["The witness remained ", "reticent", " when questioned about the controversial incident."],
    definition: "Unwilling to speak openly."
  },
  {
    word: "Reticent",
    sentenceParts: ["Although highly knowledgeable, the professor was ", "reticent", " about discussing his personal life."],
    definition: "Reserved or reluctant to reveal personal information."
  },
  {
    word: "Reticent",
    sentenceParts: ["The politician became increasingly ", "reticent", " when asked about the investigation."],
    definition: "Hesitant to express opinions or provide information."
  },
  {
    word: "Forthright",
    sentenceParts: ["The scientist was ", "forthright", " about the limitations of her research."],
    definition: "Direct and honest."
  },
  {
    word: "Forthright",
    sentenceParts: ["His ", "forthright", " criticism surprised the members of the committee."],
    definition: "Openly expressing opinions without hesitation."
  },
  {
    word: "Forthright",
    sentenceParts: ["The journalist gave a ", "forthright", " account of the political controversy."],
    definition: "Clear, straightforward, and candid."
  },
  {
    word: "Taciturn",
    sentenceParts: ["The ", "taciturn", " professor rarely spoke during departmental meetings."],
    definition: "Habitually quiet and reserved."
  },
  {
    word: "Taciturn",
    sentenceParts: ["Although surrounded by colleagues, the ", "taciturn", " scientist preferred to work independently."],
    definition: "Someone who speaks very little."
  },
  {
    word: "Taciturn",
    sentenceParts: ["His ", "taciturn", " nature made it difficult for new employees to approach him."],
    definition: "Characterized by minimal conversation."
  },
  {
    word: "Garrulous",
    sentenceParts: ["The ", "garrulous", " historian spent hours discussing seemingly insignificant details of ancient civilizations."],
    definition: "Excessively talkative."
  },
  {
    word: "Garrulous",
    sentenceParts: ["Her ", "garrulous", " colleague frequently interrupted meetings with lengthy stories."],
    definition: "Inclined to talk at excessive length."
  },
  {
    word: "Garrulous",
    sentenceParts: ["The ", "garrulous", " guest dominated the dinner conversation."],
    definition: "Someone who talks constantly and often unnecessarily."
  },
  {
    word: "Gregarious",
    sentenceParts: ["The ", "gregarious", " professor enjoyed discussing research with students and colleagues."],
    definition: "Sociable and fond of interacting with others."
  },
  {
    word: "Gregarious",
    sentenceParts: ["Because of her ", "gregarious", " personality, she quickly established friendships at the university."],
    definition: "Outgoing and comfortable around people."
  },
  {
    word: "Gregarious",
    sentenceParts: ["The ", "gregarious", " animals naturally gathered in large groups."],
    definition: "Living or behaving in groups rather than individually."
  },
  {
    word: "Affable",
    sentenceParts: ["The ", "affable", " professor welcomed questions from students after every lecture."],
    definition: "Friendly and easy to approach."
  },
  {
    word: "Affable",
    sentenceParts: ["His ", "affable", " personality helped him establish strong professional relationships."],
    definition: "Pleasant and approachable in social interactions."
  },
  {
    word: "Affable",
    sentenceParts: ["Despite his considerable authority, the director remained ", "affable", " toward his employees."],
    definition: "Warm and agreeable in manner."
  },
  {
    word: "Amiable",
    sentenceParts: ["The ", "amiable", " host made every guest feel welcome."],
    definition: "Friendly and pleasant."
  },
  {
    word: "Amiable",
    sentenceParts: ["The two researchers maintained an ", "amiable", " relationship despite their disagreements."],
    definition: "Characterized by friendliness and goodwill."
  },
  {
    word: "Amiable",
    sentenceParts: ["Her ", "amiable", " disposition made her popular among her classmates."],
    definition: "Having a pleasant and agreeable personality."
  },
  {
    word: "Benevolent",
    sentenceParts: ["The ", "benevolent", " philanthropist donated millions of dollars to educational institutions."],
    definition: "Kind and generous, especially toward others."
  },
  {
    word: "Benevolent",
    sentenceParts: ["The ", "benevolent", " organization provided financial assistance to struggling families."],
    definition: "Intended to promote the welfare of others."
  },
  {
    word: "Benevolent",
    sentenceParts: ["The king was remembered as a ", "benevolent", " ruler who prioritized the needs of his citizens."],
    definition: "Characterized by kindness and goodwill."
  },
  {
    word: "Malevolent",
    sentenceParts: ["The novel's ", "malevolent", " antagonist attempted to destroy the peaceful community."],
    definition: "Wishing to cause harm or suffering."
  },
  {
    word: "Malevolent",
    sentenceParts: ["The historian described the ruler's ", "malevolent", " intentions toward neighboring civilizations."],
    definition: "Characterized by harmful or evil intentions."
  },
  {
    word: "Malevolent",
    sentenceParts: ["The character gave the protagonist a ", "malevolent", " stare."],
    definition: "Expressing hostility or ill will."
  },
  {
    word: "Magnanimous",
    sentenceParts: ["The ", "magnanimous", " winner congratulated the competitor who had lost."],
    definition: "Generous and gracious, especially toward a rival."
  },
  {
    word: "Magnanimous",
    sentenceParts: ["Despite being criticized unfairly, the ", "magnanimous", " leader refused to retaliate."],
    definition: "Willing to forgive or overlook an insult."
  },
  {
    word: "Magnanimous",
    sentenceParts: ["The ", "magnanimous", " donor funded educational programs without seeking recognition."],
    definition: "Generous and unselfish in spirit."
  },
  {
    word: "Haughty",
    sentenceParts: ["The ", "haughty", " aristocrat dismissed the opinions of anyone outside his social class."],
    definition: "Arrogantly believing oneself superior to others."
  },
  {
    word: "Haughty",
    sentenceParts: ["Her ", "haughty", " expression suggested that she considered the assignment beneath her."],
    definition: "Showing excessive pride and superiority."
  },
  {
    word: "Haughty",
    sentenceParts: ["The official responded with a ", "haughty", " attitude toward the reporters."],
    definition: "Acting in a condescending or arrogant manner."
  },
  {
    word: "Patronizing",
    sentenceParts: ["The professor's ", "patronizing", " explanation made the advanced students feel underestimated."],
    definition: "Treating someone as though they are less intelligent or capable."
  },
  {
    word: "Patronizing",
    sentenceParts: ["His ", "patronizing", " remarks suggested that he believed his colleagues were incapable of understanding the issue."],
    definition: "Displaying an attitude of superiority toward others."
  },
  {
    word: "Patronizing",
    sentenceParts: ["The manager adopted a ", "patronizing", " tone when addressing the new employees."],
    definition: "Speaking in a falsely kind manner that implies another person is inferior."
  },
  {
    word: "Ostentatious",
    sentenceParts: ["The wealthy businessman purchased an ", "ostentatious", " mansion to display his financial success."],
    definition: "Excessively showy or designed to attract attention."
  },
  {
    word: "Ostentatious",
    sentenceParts: ["Her ", "ostentatious", " jewelry distracted the audience during the formal presentation."],
    definition: "Displaying wealth or status in an extravagant manner."
  },
  {
    word: "Ostentatious",
    sentenceParts: ["The palace's ", "ostentatious", " decorations reflected the ruler's desire to demonstrate power."],
    definition: "Characterized by excessive and conspicuous display."
  },
  {
    word: "Pretentious",
    sentenceParts: ["The critic described the novel as ", "pretentious", " because it used unnecessarily complicated language."],
    definition: "Attempting to appear more intelligent or important than one actually is."
  },
  {
    word: "Pretentious",
    sentenceParts: ["His ", "pretentious", " speech was filled with technical terminology that contributed little to the discussion."],
    definition: "Trying too hard to appear sophisticated or impressive."
  },
  {
    word: "Pretentious",
    sentenceParts: ["The restaurant's ", "pretentious", " atmosphere discouraged ordinary customers."],
    definition: "Artificially impressive or excessively concerned with appearing refined."
  },
  {
    word: "Complacent",
    sentenceParts: ["The company became ", "complacent", " after several years of financial success."],
    definition: "Overly satisfied with one's current situation and therefore unconcerned about improvement."
  },
  {
    word: "Complacent",
    sentenceParts: ["The researchers warned against becoming ", "complacent", " despite their promising results."],
    definition: "Self-satisfied in a way that discourages further effort."
  },
  {
    word: "Complacent",
    sentenceParts: ["The government grew ", "complacent", " about the increasing environmental problems."],
    definition: "Unreasonably unconcerned about potential difficulties."
  },
  {
    word: "Tenacious",
    sentenceParts: ["The ", "tenacious", " scientist continued investigating the problem despite repeated failures."],
    definition: "Persistent and unwilling to give up."
  },
  {
    word: "Tenacious",
    sentenceParts: ["Her ", "tenacious", " pursuit of justice eventually resulted in legal reform."],
    definition: "Determined to achieve a goal despite obstacles."
  },
  {
    word: "Tenacious",
    sentenceParts: ["The roots of the ", "tenacious", " plant continued growing through the rocky soil."],
    definition: "Strongly persistent and difficult to remove or stop."
  },
  {
    word: "Zealous",
    sentenceParts: ["The ", "zealous", " activist devoted most of her time to environmental protection."],
    definition: "Showing intense enthusiasm or dedication."
  },
  {
    word: "Zealous",
    sentenceParts: ["The historian was a ", "zealous", " advocate for preserving endangered cultural artifacts."],
    definition: "Passionately committed to supporting a cause."
  },
  {
    word: "Zealous",
    sentenceParts: ["The ", "zealous", " students campaigned tirelessly for educational reform."],
    definition: "Displaying great energy and enthusiasm."
  },
  {
    word: "Vehement",
    sentenceParts: ["The scientist issued a ", "vehement", " objection to the inaccurate interpretation of her research."],
    definition: "Forceful and passionate in expressing disagreement."
  },
  {
    word: "Vehement",
    sentenceParts: ["The politician delivered a ", "vehement", " defense of the proposed legislation."],
    definition: "Expressed with intense emotion and conviction."
  },
  {
    word: "Vehement",
    sentenceParts: ["Residents voiced ", "vehement", " opposition to the construction project."],
    definition: "Extremely strong or intense in feeling."
  },
  {
    word: "Scrupulous",
    sentenceParts: ["The ", "scrupulous", " researcher carefully documented every stage of the experiment."],
    definition: "Extremely careful and thorough."
  },
  {
    word: "Scrupulous",
    sentenceParts: ["The journalist was ", "scrupulous", " about verifying information before publishing an article."],
    definition: "Strictly attentive to accuracy and detail."
  },
  {
    word: "Scrupulous",
    sentenceParts: ["The ", "scrupulous", " accountant refused to approve any questionable financial transactions."],
    definition: "Guided by strong moral principles and honesty."
  },
  {
    word: "Analogous",
    sentenceParts: ["The structure of the human brain is ", "analogous", " in certain respects to a complex computer network."],
    definition: "Similar in certain ways, allowing a comparison."
  },
  {
    word: "Analogous",
    sentenceParts: ["The historian argued that the economic crisis was ", "analogous", " to an earlier financial collapse."],
    definition: "Comparable because of shared characteristics."
  },
  {
    word: "Analogous",
    sentenceParts: ["The relationship between a cell and its nucleus is ", "analogous", " to the relationship between a country and its government."],
    definition: "Corresponding to another relationship in a similar way."
  },
  {
    word: "Contingent",
    sentenceParts: ["The success of the project is ", "contingent", " upon receiving additional funding."],
    definition: "Dependent on something else happening."
  },
  {
    word: "Contingent",
    sentenceParts: ["The university offered admission ", "contingent", " on the student's completion of specific requirements."],
    definition: "Conditional upon fulfilling certain conditions."
  },
  {
    word: "Contingent",
    sentenceParts: ["The committee considered several ", "contingent", " possibilities before making its decision."],
    definition: "Dependent on circumstances that may or may not occur."
  },
  {
    word: "Aggregate",
    sentenceParts: ["The ", "aggregate", " income of all participating households increased during the study."],
    definition: "The total amount formed by combining multiple individual amounts."
  },
  {
    word: "Aggregate",
    sentenceParts: ["Researchers examined the ", "aggregate", " effects of several environmental factors."],
    definition: "The combined effect of separate elements."
  },
  {
    word: "Aggregate",
    sentenceParts: ["The ", "aggregate", " of the individual measurements revealed a consistent pattern."],
    definition: "A whole formed from multiple separate parts."
  },
  {
    word: "Disparate",
    sentenceParts: ["The research team combined ", "disparate", " sources of information to develop a comprehensive explanation."],
    definition: "Fundamentally different or unrelated."
  },
  {
    word: "Disparate",
    sentenceParts: ["The two communities had ", "disparate", " cultural traditions despite sharing the same geographical region."],
    definition: "Significantly different in nature or character."
  },
  {
    word: "Disparate",
    sentenceParts: ["The committee struggled to reconcile the ", "disparate", " opinions of its members."],
    definition: "Conflicting or widely varying."
  },
  {
    word: "Interdependent",
    sentenceParts: ["The economies of neighboring countries are increasingly ", "interdependent", "."],
    definition: "Mutually dependent on one another."
  },
  {
    word: "Interdependent",
    sentenceParts: ["The organs of the human body are ", "interdependent", " because each contributes to the functioning of the whole."],
    definition: "Connected through mutual reliance."
  },
  {
    word: "Interdependent",
    sentenceParts: ["The success of the two departments depends on their ", "interdependent", " responsibilities."],
    definition: "Requiring cooperation because each part relies on the others."
  },
  {
    word: "Ramification",
    sentenceParts: ["The researchers examined the long-term ", "ramifications", " of industrial pollution."],
    definition: "Additional or indirect consequences of an action or event."
  },
  {
    word: "Ramification",
    sentenceParts: ["The new legislation could have significant ", "ramifications", " for small businesses."],
    definition: "Possible effects or results, particularly those that are complicated or far-reaching."
  },
  {
    word: "Ramification",
    sentenceParts: ["The politician failed to consider the legal ", "ramifications", " of his decision."],
    definition: "Consequences that arise from a particular action."
  },
  {
    word: "Repercussion",
    sentenceParts: ["The company's unethical practices had serious ", "repercussions", " for its reputation."],
    definition: "Negative or unintended consequences."
  },
  {
    word: "Repercussion",
    sentenceParts: ["The government faced international ", "repercussions", " after violating the agreement."],
    definition: "Consequences resulting from an action, often affecting others."
  },
  {
    word: "Repercussion",
    sentenceParts: ["The employee experienced professional ", "repercussions", " after repeatedly ignoring company regulations."],
    definition: "An unfavorable result caused by previous behavior."
  },
  {
    word: "Precursor",
    sentenceParts: ["Early experiments with electricity served as ", "precursors", " to modern electrical technology."],
    definition: "Something that comes before and contributes to the development of something else."
  },
  {
    word: "Precursor",
    sentenceParts: ["Rising political tensions were a ", "precursor", " to the revolution."],
    definition: "An earlier event that signals or leads toward a later event."
  },
  {
    word: "Precursor",
    sentenceParts: ["The discovery of certain chemical compounds was a ", "precursor", " to the development of modern medicine."],
    definition: "An earlier development that makes a later advancement possible."
  },
  {
    word: "Inception",
    sentenceParts: ["Since its ", "inception", ", the organization has focused on improving access to education."],
    definition: "The beginning or establishment of something."
  },
  {
    word: "Inception",
    sentenceParts: ["The scientist had supported the theory from its ", "inception", "."],
    definition: "The initial stage at which something first develops."
  },
  {
    word: "Inception",
    sentenceParts: ["The project experienced financial difficulties shortly after its ", "inception", "."],
    definition: "The point at which an undertaking or process begins."
  },
  {
    word: "Impetus",
    sentenceParts: ["The discovery of a new fossil provided the ", "impetus", " for additional archaeological research."],
    definition: "Something that motivates or stimulates action."
  },
  {
    word: "Impetus",
    sentenceParts: ["Economic instability served as the ", "impetus", " for political reform."],
    definition: "A driving force that causes change."
  },
  {
    word: "Impetus",
    sentenceParts: ["Her professor's encouragement gave her the ", "impetus", " to pursue a career in science."],
    definition: "An influence that inspires someone to begin or continue an activity."
  },
  {
    word: "Emanate",
    sentenceParts: ["A strange odor ", "emanated", " from the abandoned laboratory."],
    definition: "Originated from or came out of a particular source."
  },
  {
    word: "Emanate",
    sentenceParts: ["The historian argued that many political reforms ", "emanated", " from public dissatisfaction."],
    definition: "Developed or originated as a result of something."
  },
  {
    word: "Emanate",
    sentenceParts: ["A sense of confidence ", "emanated", " from the speaker throughout the presentation."],
    definition: "Seemed to radiate or spread outward from someone or something."
  },
  {
    word: "Inadvertent",
    sentenceParts: ["The researcher made an ", "inadvertent", " error while entering the experimental data."],
    definition: "Unintentional or accidental."
  },
  {
    word: "Inadvertent",
    sentenceParts: ["The company's ", "inadvertent", " disclosure exposed confidential information."],
    definition: "Occurring without deliberate intention."
  },
  {
    word: "Inadvertent",
    sentenceParts: ["His ", "inadvertent", " remarks offended several members of the audience."],
    definition: "Done accidentally without intending to cause a particular result."
  },
  {
    word: "Abate",
    sentenceParts: ["The intensity of the storm began to ", "abate", " during the evening."],
    definition: "Become less severe or intense."
  },
  {
    word: "Abate",
    sentenceParts: ["Public criticism did not ", "abate", " despite the politician's apology."],
    definition: "Decrease or weaken."
  },
  {
    word: "Abate",
    sentenceParts: ["The patient's symptoms gradually ", "abated", " after receiving treatment."],
    definition: "Become less noticeable or serious."
  },
  {
    word: "Aberration",
    sentenceParts: ["The unusually high temperature was considered an ", "aberration", " in the region's climate records."],
    definition: "An unusual occurrence that differs from the normal pattern."
  },
  {
    word: "Aberration",
    sentenceParts: ["The scientist initially dismissed the result as an ", "aberration", "."],
    definition: "An irregularity or deviation from what is expected."
  },
  {
    word: "Aberration",
    sentenceParts: ["The historian argued that the ruler's behavior was an ", "aberration", " rather than a characteristic of the entire dynasty."],
    definition: "An exception that differs from the usual condition."
  },
  {
    word: "Abrogate",
    sentenceParts: ["The government voted to ", "abrogate", " the outdated treaty."],
    definition: "Formally abolish or cancel an agreement or law."
  },
  {
    word: "Abrogate",
    sentenceParts: ["The new administration sought to ", "abrogate", " several regulations established by its predecessor."],
    definition: "Officially revoke or repeal something."
  },
  {
    word: "Abrogate",
    sentenceParts: ["Neither party possessed the authority to unilaterally ", "abrogate", " the contract."],
    definition: "Terminate a formal agreement or obligation."
  },
  {
    word: "Accentuate",
    sentenceParts: ["The contrast between light and darkness ", "accentuates", " the painting's dramatic atmosphere."],
    definition: "Emphasizes or makes something more noticeable."
  },
  {
    word: "Accentuate",
    sentenceParts: ["The author's repeated descriptions ", "accentuate", " the protagonist's isolation."],
    definition: "Draws attention to a particular characteristic."
  },
  {
    word: "Accentuate",
    sentenceParts: ["The new architectural design ", "accentuates", " the building's historical features."],
    definition: "Highlights or makes a quality more prominent."
  },
  {
    word: "Acquiesce",
    sentenceParts: ["After considerable debate, the committee ", "acquiesced", " to the proposed changes."],
    definition: "Accepted something reluctantly without protesting."
  },
  {
    word: "Acquiesce",
    sentenceParts: ["The employee ", "acquiesced", " to the manager's decision despite disagreeing with it."],
    definition: "Submitted or agreed without resistance."
  },
  {
    word: "Acquiesce",
    sentenceParts: ["The government refused to ", "acquiesce", " to the demands of the opposing group."],
    definition: "Yielded or consented to another party's wishes."
  },
  {
    word: "Adversarial",
    sentenceParts: ["The ", "adversarial", " relationship between the two political parties prevented meaningful cooperation."],
    definition: "Characterized by opposition or conflict."
  },
  {
    word: "Adversarial",
    sentenceParts: ["The courtroom adopted an ", "adversarial", " system in which opposing sides presented competing arguments."],
    definition: "Involving two parties that argue against each other."
  },
  {
    word: "Adversarial",
    sentenceParts: ["The negotiations became increasingly ", "adversarial", " as disagreements intensified."],
    definition: "Hostile or confrontational in nature."
  },
  {
    word: "Affinity",
    sentenceParts: ["The researcher developed an ", "affinity", " for studying ancient languages."],
    definition: "A natural liking or attraction toward something."
  },
  {
    word: "Affinity",
    sentenceParts: ["The two artists shared an ", "affinity", " for unconventional artistic techniques."],
    definition: "A similarity or connection between people or things."
  },
  {
    word: "Affinity",
    sentenceParts: ["Certain chemical elements have a strong ", "affinity", " for one another."],
    definition: "A natural tendency to combine or associate."
  },
  {
    word: "Anachronistic",
    sentenceParts: ["The film included an ", "anachronistic", " reference to a technology that had not yet been invented during the historical period depicted."],
    definition: "Belonging to the wrong historical period."
  },
  {
    word: "Anachronistic",
    sentenceParts: ["The historian criticized the textbook for describing ancient societies using ", "anachronistic", " modern assumptions."],
    definition: "Applying ideas or standards from a later period to an earlier one."
  },
  {
    word: "Anachronistic",
    sentenceParts: ["The traditional institution appeared ", "anachronistic", " in an increasingly modern society."],
    definition: "Outdated or inconsistent with the present era."
  },
  {
    word: "Antithetical",
    sentenceParts: ["The author's belief that freedom requires responsibility is ", "antithetical", " to the idea that individuals should face no restrictions."],
    definition: "Directly opposed or fundamentally contradictory."
  },
  {
    word: "Antithetical",
    sentenceParts: ["The proposed policy was ", "antithetical", " to the organization's established principles."],
    definition: "Completely inconsistent with something."
  },
  {
    word: "Antithetical",
    sentenceParts: ["Cooperation is ", "antithetical", " to the hostile environment created by constant competition."],
    definition: "Representing the opposite of a particular quality or concept."
  },
  {
    word: "Archaic",
    sentenceParts: ["The historian translated several ", "archaic", " expressions found in the ancient manuscript."],
    definition: "Belonging to an earlier period and no longer commonly used."
  },
  {
    word: "Archaic",
    sentenceParts: ["The government replaced an ", "archaic", " law that no longer reflected modern social conditions."],
    definition: "Outdated or obsolete."
  },
  {
    word: "Archaic",
    sentenceParts: ["The poem contains ", "archaic", " vocabulary that is unfamiliar to contemporary readers."],
    definition: "Using old-fashioned language that has largely disappeared from modern usage."
  },
  {
    word: "Ascertain",
    sentenceParts: ["The investigators attempted to ", "ascertain", " the cause of the equipment failure."],
    definition: "Discover or determine something with certainty."
  },
  {
    word: "Ascertain",
    sentenceParts: ["Researchers conducted additional experiments to ", "ascertain", " whether the theory was accurate."],
    definition: "Establish the truth or accuracy of something."
  },
  {
    word: "Ascertain",
    sentenceParts: ["The historian examined several documents to ", "ascertain", " the author's identity."],
    definition: "Find out or establish a particular fact."
  },
  {
    word: "Astute",
    sentenceParts: ["The ", "astute", " investor recognized the potential risks before purchasing the company's shares."],
    definition: "Showing sharp judgment and the ability to understand situations quickly."
  },
  {
    word: "Astute",
    sentenceParts: ["Her ", "astute", " observation revealed a flaw in the researcher's argument."],
    definition: "Perceptive and intelligent."
  },
  {
    word: "Astute",
    sentenceParts: ["The historian made an ", "astute", " distinction between the political motives and economic causes of the conflict."],
    definition: "Demonstrating keen insight and careful reasoning."
  },
  {
    word: "Austere",
    sentenceParts: ["The monastery maintained an ", "austere", " lifestyle that discouraged unnecessary luxuries."],
    definition: "Simple and without excessive comfort or decoration."
  },
  {
    word: "Austere",
    sentenceParts: ["The building's ", "austere", " architecture emphasized function rather than ornamentation."],
    definition: "Plain, severe, and lacking decorative features."
  },
  {
    word: "Austere",
    sentenceParts: ["The professor adopted an ", "austere", " teaching style that emphasized discipline and strict expectations."],
    definition: "Strict, serious, and without unnecessary indulgence."
  },
  {
    word: "Belie",
    sentenceParts: ["Her confident expression ", "belied", " the uncertainty she felt about the presentation."],
    definition: "Gave a false impression of something."
  },
  {
    word: "Belie",
    sentenceParts: ["The region's peaceful appearance ", "belied", " the political tensions developing beneath the surface."],
    definition: "Concealed or contradicted the true situation."
  },
  {
    word: "Belie",
    sentenceParts: ["His modest clothing ", "belied", " his considerable wealth."],
    definition: "Disguised or misrepresented an underlying reality."
  },
  {
    word: "Bolster",
    sentenceParts: ["The researcher included additional statistics to ", "bolster", " her argument."],
    definition: "Strengthen or support a claim."
  },
  {
    word: "Bolster",
    sentenceParts: ["The government introduced financial incentives to ", "bolster", " the struggling economy."],
    definition: "Improve or reinforce something that is weak."
  },
  {
    word: "Bolster",
    sentenceParts: ["The newly discovered documents ", "bolstered", " the historian's original theory."],
    definition: "Provide additional evidence or support."
  },
  {
    word: "Brevity",
    sentenceParts: ["The professor appreciated the ", "brevity", " of the student's explanation."],
    definition: "The quality of being brief or concise."
  },
  {
    word: "Brevity",
    sentenceParts: ["The author used ", "brevity", " to make the final paragraph more powerful."],
    definition: "Expressing ideas in few words."
  },
  {
    word: "Brevity",
    sentenceParts: ["Despite its ", "brevity", ", the speech communicated several complex arguments."],
    definition: "Shortness in duration or length without necessarily sacrificing meaning."
  },
  {
    word: "Candor",
    sentenceParts: ["The journalist appreciated the politician's ", "candor", " during the interview."],
    definition: "Honesty and openness."
  },
  {
    word: "Candor",
    sentenceParts: ["Her ", "candor", " about the project's limitations strengthened her credibility."],
    definition: "Willingness to speak truthfully and directly."
  },
  {
    word: "Candor",
    sentenceParts: ["The manager addressed the employees with complete ", "candor", " about the company's financial difficulties."],
    definition: "Frankness without attempting to conceal uncomfortable information."
  },
  {
    word: "Capricious",
    sentenceParts: ["The ruler's ", "capricious", " decisions made the political environment unpredictable."],
    definition: "Unpredictable and subject to sudden changes."
  },
  {
    word: "Capricious",
    sentenceParts: ["The ", "capricious", " weather made it difficult for farmers to plan their planting schedules."],
    definition: "Changing frequently and without an obvious reason."
  },
  {
    word: "Capricious",
    sentenceParts: ["His ", "capricious", " behavior frustrated his colleagues."],
    definition: "Acting according to sudden impulses rather than consistent reasoning."
  },
  {
    word: "Circumscribe",
    sentenceParts: ["The new regulations ", "circumscribed", " the company's ability to expand into foreign markets."],
    definition: "Restricted or limited the range of something."
  },
  {
    word: "Circumscribe",
    sentenceParts: ["The researcher ", "circumscribed", " the scope of the study to focus on a specific population."],
    definition: "Established boundaries around an investigation."
  },
  {
    word: "Circumscribe",
    sentenceParts: ["Social expectations often ", "circumscribe", " the opportunities available to certain groups."],
    definition: "Limit someone's freedom, choices, or opportunities."
  },
  {
    word: "Conspicuous",
    sentenceParts: ["The bright red sculpture was ", "conspicuous", " among the gray buildings."],
    definition: "Easily noticed or attracting attention."
  },
  {
    word: "Conspicuous",
    sentenceParts: ["The researcher identified a ", "conspicuous", " difference between the two experimental groups."],
    definition: "Clearly noticeable or obvious."
  },
  {
    word: "Conspicuous",
    sentenceParts: ["His absence from the important meeting was ", "conspicuous", "."],
    definition: "Particularly noticeable because it is unusual or unexpected."
  },
  {
    word: "Contrive",
    sentenceParts: ["The engineer ", "contrived", " a solution that allowed the machine to operate more efficiently."],
    definition: "Devised or created something through careful planning."
  },
  {
    word: "Contrive",
    sentenceParts: ["The novelist ", "contrived", " an unexpected ending to surprise readers."],
    definition: "Deliberately arranged or invented an event or situation."
  },
  {
    word: "Contrive",
    sentenceParts: ["The students ", "contrived", " a method for completing the experiment with limited materials."],
    definition: "Developed an ingenious or carefully planned approach."
  },
  {
    word: "Copious",
    sentenceParts: ["The researcher collected ", "copious", " amounts of data during the experiment."],
    definition: "Abundant or available in large quantities."
  },
  {
    word: "Copious",
    sentenceParts: ["The historian provided ", "copious", " evidence to support her interpretation of the event."],
    definition: "Existing in a plentiful amount."
  },
  {
    word: "Copious",
    sentenceParts: ["The author included ", "copious", " notes to explain the historical background of the novel."],
    definition: "Extensive and containing a great deal of information."
  },
  {
    word: "Deference",
    sentenceParts: ["The students showed ", "deference", " to the professor because of his extensive knowledge."],
    definition: "Respectful submission to another person's authority or judgment."
  },
  {
    word: "Deference",
    sentenceParts: ["The young politician spoke with ", "deference", " when discussing the experienced statesman's achievements."],
    definition: "An attitude of respect toward someone considered more authoritative."
  },
  {
    word: "Deference",
    sentenceParts: ["The committee accepted the expert's recommendation with considerable ", "deference", "."],
    definition: "Giving special weight to another person's knowledge or position."
  },
  {
    word: "Delineate",
    sentenceParts: ["The researcher ", "delineated", " the differences between the two competing theories."],
    definition: "Described or explained something precisely."
  },
  {
    word: "Delineate",
    sentenceParts: ["The map ", "delineates", " the boundaries of the protected region."],
    definition: "Clearly marks or outlines the limits of something."
  },
  {
    word: "Delineate",
    sentenceParts: ["The author carefully ", "delineated", " the responsibilities of each character."],
    definition: "Defined or established the characteristics of something."
  },
  {
    word: "Demarcate",
    sentenceParts: ["The river ", "demarcates", " the boundary between the two neighboring countries."],
    definition: "Separates or marks the boundary between two areas."
  },
  {
    word: "Demarcate",
    sentenceParts: ["The professor ", "demarcated", " the different stages of the research process."],
    definition: "Clearly distinguished one section or category from another."
  },
  {
    word: "Demarcate",
    sentenceParts: ["The treaty was designed to ", "demarcate", " the territories controlled by each nation."],
    definition: "Establishes an official dividing line."
  },
  {
    word: "Denote",
    sentenceParts: ["In the equation, the letter x ", "denotes", " an unknown variable."],
    definition: "Represents or stands for something."
  },
  {
    word: "Denote",
    sentenceParts: ["The term ", "denotes", " a specific category of ancient pottery."],
    definition: "Indicates or identifies a particular meaning."
  },
  {
    word: "Denote",
    sentenceParts: ["The presence of the symbol ", "denotes", " that the building has historical significance."],
    definition: "Serves as a sign or indicator of something."
  },
  {
    word: "Desolate",
    sentenceParts: ["The abandoned village appeared ", "desolate", " after its residents relocated."],
    definition: "Empty, deserted, and lacking signs of life."
  },
  {
    word: "Desolate",
    sentenceParts: ["The ", "desolate", " landscape contained little vegetation and few visible signs of civilization."],
    definition: "Barren and uninhabited."
  },
  {
    word: "Desolate",
    sentenceParts: ["The character felt ", "desolate", " after losing contact with her closest friends."],
    definition: "Experiencing profound loneliness or sadness."
  },
  {
    word: "Disparage",
    sentenceParts: ["The critic ", "disparaged", " the artist's work without offering a meaningful explanation."],
    definition: "Belittled or expressed disrespect toward something."
  },
  {
    word: "Disparage",
    sentenceParts: ["The politician attempted to ", "disparage", " his opponent's qualifications."],
    definition: "Spoke negatively about someone to reduce their reputation."
  },
  {
    word: "Disparage",
    sentenceParts: ["The historian warned against ", "disparaging", " ancient civilizations based on modern standards."],
    definition: "Treating something as inferior or unworthy of respect."
  },
  {
    word: "Disseminate",
    sentenceParts: ["The organization ", "disseminated", " information about the new educational program through local schools."],
    definition: "Distributed information widely."
  },
  {
    word: "Disseminate",
    sentenceParts: ["Scientists ", "disseminated", " their findings through academic journals and conferences."],
    definition: "Made research or knowledge available to a broad audience."
  },
  {
    word: "Disseminate",
    sentenceParts: ["Social media allows inaccurate information to ", "disseminate", " rapidly."],
    definition: "Spread information from one source to many others."
  },
  {
    word: "Dogmatic",
    sentenceParts: ["The ", "dogmatic", " philosopher refused to consider interpretations that challenged his established beliefs."],
    definition: "Strongly attached to beliefs and unwilling to question them."
  },
  {
    word: "Dogmatic",
    sentenceParts: ["The professor's ", "dogmatic", " approach discouraged students from expressing alternative opinions."],
    definition: "Insisting that one's opinions are unquestionably correct."
  },
  {
    word: "Dogmatic",
    sentenceParts: ["The organization adopted a ", "dogmatic", " position on an issue that remained controversial."],
    definition: "Rigidly committed to a particular set of principles."
  },
  {
    word: "Eclectic",
    sentenceParts: ["The museum displayed an ", "eclectic", " collection of artwork from several different cultures."],
    definition: "Composed of diverse styles, influences, or sources."
  },
  {
    word: "Eclectic",
    sentenceParts: ["Her ", "eclectic", " musical preferences included classical compositions, jazz, and electronic music."],
    definition: "Drawing from a wide variety of different influences."
  },
  {
    word: "Eclectic",
    sentenceParts: ["The architect developed an ", "eclectic", " design that combined traditional and modern elements."],
    definition: "Combining different approaches or styles into one."
  },
  {
    word: "Efficacy",
    sentenceParts: ["The clinical trial evaluated the ", "efficacy", " of the new medication."],
    definition: "The ability of something to produce its intended result."
  },
  {
    word: "Efficacy",
    sentenceParts: ["Researchers questioned the ", "efficacy", " of the educational program after observing limited improvements."],
    definition: "How effectively something works."
  },
  {
    word: "Efficacy",
    sentenceParts: ["The study demonstrated the ", "efficacy", " of the conservation strategy in protecting endangered species."],
    definition: "Effectiveness in achieving a particular objective."
  },
  {
    word: "Elusive",
    sentenceParts: ["The exact origin of the ancient civilization remains ", "elusive", " to historians."],
    definition: "Difficult to discover, identify, or understand."
  },
  {
    word: "Elusive",
    sentenceParts: ["Despite extensive investigation, the scientist could not find the ", "elusive", " chemical compound."],
    definition: "Difficult to locate or obtain."
  },
  {
    word: "Elusive",
    sentenceParts: ["A clear explanation of the author's intentions proved ", "elusive", "."],
    definition: "Difficult to grasp or comprehend."
  },
  {
    word: "Enigmatic",
    sentenceParts: ["The ancient inscription contained an ", "enigmatic", " message that scholars have struggled to interpret."],
    definition: "Mysterious or difficult to understand."
  },
  {
    word: "Enigmatic",
    sentenceParts: ["The ", "enigmatic", " artist rarely discussed the meaning of her paintings."],
    definition: "Difficult to interpret because information is unclear or concealed."
  },
  {
    word: "Enigmatic",
    sentenceParts: ["The scientist's ", "enigmatic", " remarks left the audience uncertain about her discovery."],
    definition: "Puzzling or seemingly inexplicable."
  },
  {
    word: "Equivocal",
    sentenceParts: ["The witness gave an ", "equivocal", " response when asked whether he had seen the suspect."],
    definition: "Ambiguous or unclear, allowing multiple interpretations."
  },
  {
    word: "Equivocal",
    sentenceParts: ["The experimental results were ", "equivocal", " and failed to support either hypothesis conclusively."],
    definition: "Uncertain or inconclusive."
  },
  {
    word: "Equivocal",
    sentenceParts: ["The politician made an ", "equivocal", " statement that avoided directly supporting either position."],
    definition: "Deliberately unclear or open to different interpretations."
  },
  {
    word: "Extrapolate",
    sentenceParts: ["Researchers used existing climate data to ", "extrapolate", " future temperature patterns."],
    definition: "Estimate future values using existing information."
  },
  {
    word: "Extrapolate",
    sentenceParts: ["The historian ", "extrapolated", " from limited evidence to suggest what the civilization's economy might have looked like."],
    definition: "Draw a conclusion beyond the information directly available."
  },
  {
    word: "Extrapolate",
    sentenceParts: ["Scientists ", "extrapolated", " the results of the small experiment to predict larger-scale outcomes."],
    definition: "Extend known information to make predictions about unknown situations."
  },
  {
    word: "Fervent",
    sentenceParts: ["The activist delivered a ", "fervent", " speech supporting environmental conservation."],
    definition: "Showing intense passion or enthusiasm."
  },
  {
    word: "Fervent",
    sentenceParts: ["She was a ", "fervent", " supporter of expanding access to education."],
    definition: "Deeply committed to a particular cause or belief."
  },
  {
    word: "Fervent",
    sentenceParts: ["The audience responded with ", "fervent", " applause after the performance."],
    definition: "Expressing powerful enthusiasm or emotion."
  },
  {
    word: "Fortuitous",
    sentenceParts: ["A ", "fortuitous", " discovery during the excavation revealed an important historical artifact."],
    definition: "Happening by chance, often with a favorable result."
  },
  {
    word: "Fortuitous",
    sentenceParts: ["Their ", "fortuitous", " meeting eventually led to a successful research partnership."],
    definition: "Resulting from an unexpected but fortunate circumstance."
  },
  {
    word: "Fortuitous",
    sentenceParts: ["The scientist considered the unexpected availability of the laboratory a ", "fortuitous", " opportunity."],
    definition: "Happening unexpectedly in a beneficial way."
  },
  {
    word: "Incongruous",
    sentenceParts: ["The modern sculpture appeared ", "incongruous", " among the museum's collection of ancient artifacts."],
    definition: "Out of place or inconsistent with its surroundings."
  },
  {
    word: "Incongruous",
    sentenceParts: ["His cheerful response seemed ", "incongruous", " with the seriousness of the situation."],
    definition: "Inappropriate or incompatible with the circumstances."
  },
  {
    word: "Incongruous",
    sentenceParts: ["The author included an ", "incongruous", " detail that disrupted the otherwise realistic narrative."],
    definition: "Not fitting naturally with the surrounding elements."
  },
  {
    word: "Indispensable",
    sentenceParts: ["Reliable data is ", "indispensable", " to conducting meaningful scientific research."],
    definition: "Absolutely necessary and impossible to do without."
  },
  {
    word: "Indispensable",
    sentenceParts: ["The assistant became ", "indispensable", " to the professor's research team."],
    definition: "So valuable or essential that the work depends on it."
  },
  {
    word: "Indispensable",
    sentenceParts: ["Historical records are ", "indispensable", " for understanding the development of ancient civilizations."],
    definition: "Essential for accomplishing or understanding something."
  },
  {
    word: "Ingenuous",
    sentenceParts: ["The ", "ingenuous", " child openly expressed admiration for the unfamiliar painting."],
    definition: "Innocent, sincere, and free from deception."
  },
  {
    word: "Ingenuous",
    sentenceParts: ["Her ", "ingenuous", " response revealed that she had not understood the hidden criticism."],
    definition: "Naive or lacking experience with dishonesty."
  },
  {
    word: "Ingenuous",
    sentenceParts: ["The author portrayed the young protagonist as ", "ingenuous", " and trusting."],
    definition: "Characterized by genuine simplicity and innocence."
  },
  {
    word: "Inept",
    sentenceParts: ["The manager's ", "inept", " handling of the situation caused unnecessary confusion."],
    definition: "Lacking the necessary skill or ability."
  },
  {
    word: "Inept",
    sentenceParts: ["The government's ", "inept", " response failed to address the growing economic crisis."],
    definition: "Ineffective because of poor judgment or incompetence."
  },
  {
    word: "Inept",
    sentenceParts: ["His ", "inept", " attempt to repair the equipment made the problem worse."],
    definition: "Clumsy or unsuccessful due to a lack of skill."
  },
  {
    word: "Intransigent",
    sentenceParts: ["The ", "intransigent", " negotiator refused to consider any compromise."],
    definition: "Unwilling to change one's position or agree to compromise."
  },
  {
    word: "Intransigent",
    sentenceParts: ["The political parties remained ", "intransigent", " despite repeated attempts at negotiation."],
    definition: "Stubbornly maintaining an opinion or demand."
  },
  {
    word: "Intransigent",
    sentenceParts: ["The organization's ", "intransigent", " leadership prevented meaningful reforms."],
    definition: "Rigid and resistant to change."
  },
  {
    word: "Lucid",
    sentenceParts: ["The professor provided a ", "lucid", " explanation of the complicated economic theory."],
    definition: "Clear and easy to understand."
  },
  {
    word: "Lucid",
    sentenceParts: ["Despite the complexity of the subject, the author's writing remained ", "lucid", "."],
    definition: "Expressed in a coherent and understandable manner."
  },
  {
    word: "Lucid",
    sentenceParts: ["The researcher presented a ", "lucid", " argument supported by convincing evidence."],
    definition: "Logical, clear, and well organized."
  },
  {
    word: "Lucrative",
    sentenceParts: ["The company entered a ", "lucrative", " market that generated substantial profits."],
    definition: "Producing considerable financial gain."
  },
  {
    word: "Lucrative",
    sentenceParts: ["The scientist received a ", "lucrative", " offer from a private research institution."],
    definition: "Financially rewarding."
  },
  {
    word: "Lucrative",
    sentenceParts: ["Developing new technology became a ", "lucrative", " opportunity for the entrepreneurs."],
    definition: "Capable of producing significant monetary benefits."
  },
  {
    word: "Obsolete",
    sentenceParts: ["The invention of digital technology made many older communication devices ", "obsolete", "."],
    definition: "No longer used because something newer has replaced it."
  },
  {
    word: "Obsolete",
    sentenceParts: ["The government replaced several ", "obsolete", " regulations that no longer served their original purpose."],
    definition: "Outdated and no longer relevant."
  },
  {
    word: "Obsolete",
    sentenceParts: ["The factory discontinued its ", "obsolete", " machinery in favor of more efficient equipment."],
    definition: "No longer useful or effective because of technological or practical developments."
  },
  {
    word: "Opaque",
    sentenceParts: ["The explanation was so ", "opaque", " that few students understood the professor's argument."],
    definition: "Difficult to understand or interpret."
  },
  {
    word: "Opaque",
    sentenceParts: ["The glass was ", "opaque", ", preventing people outside the building from seeing inside."],
    definition: "Not transparent; preventing light or visibility."
  },
  {
    word: "Opaque",
    sentenceParts: ["The company's ", "opaque", " financial policies raised concerns among investors."],
    definition: "Lacking clarity or openness."
  },
  {
    word: "Ostensible",
    sentenceParts: ["The politician's ", "ostensible", " reason for supporting the legislation was to improve public education."],
    definition: "Appearing to be true or genuine, although the actual reason may differ."
  },
  {
    word: "Ostensible",
    sentenceParts: ["The ", "ostensible", " purpose of the meeting was to discuss economic reform."],
    definition: "The apparent or stated purpose."
  },
  {
    word: "Ostensible",
    sentenceParts: ["Although the organization claimed to operate independently, its ", "ostensible", " autonomy was questionable."],
    definition: "Seeming to possess a particular quality or status without necessarily having it."
  },
  {
    word: "Pervasive",
    sentenceParts: ["The ", "pervasive", " influence of technology has transformed nearly every aspect of modern communication."],
    definition: "Spreading widely throughout an area or society."
  },
  {
    word: "Pervasive",
    sentenceParts: ["Researchers examined the ", "pervasive", " effects of economic inequality across different communities."],
    definition: "Affecting many different parts of a system."
  },
  {
    word: "Pervasive",
    sentenceParts: ["A ", "pervasive", " sense of uncertainty characterized the period following the economic crisis."],
    definition: "Existing throughout an environment or situation."
  },
  {
    word: "Precarious",
    sentenceParts: ["The company's ", "precarious", " financial position made its future uncertain."],
    definition: "Unstable and potentially dangerous or unsuccessful."
  },
  {
    word: "Precarious",
    sentenceParts: ["The climber maintained his balance on a ", "precarious", " ledge."],
    definition: "Physically insecure or likely to collapse."
  },
  {
    word: "Precarious",
    sentenceParts: ["The peace agreement remained ", "precarious", " because neither government fully trusted the other."],
    definition: "Uncertain and vulnerable to sudden failure."
  },
  {
    word: "Prolific",
    sentenceParts: ["The ", "prolific", " author published more than twenty novels during her career."],
    definition: "Producing a large amount of work."
  },
  {
    word: "Prolific",
    sentenceParts: ["The region is home to a ", "prolific", " variety of plant species."],
    definition: "Producing or generating abundantly."
  },
  {
    word: "Prolific",
    sentenceParts: ["The scientist became one of the most ", "prolific", " researchers in her field."],
    definition: "Highly productive and consistently generating results."
  },
  {
    word: "Proponent",
    sentenceParts: ["The scientist was a prominent ", "proponent", " of renewable energy research."],
    definition: "Someone who publicly supports an idea or proposal."
  },
  {
    word: "Proponent",
    sentenceParts: ["As a ", "proponent", " of educational reform, the politician advocated for increased school funding."],
    definition: "An advocate or supporter of a particular cause."
  },
  {
    word: "Proponent",
    sentenceParts: ["The theory's ", "proponents", " argued that it offered a more accurate explanation of the evidence."],
    definition: "People who defend or promote a particular theory."
  },
  {
    word: "Salient",
    sentenceParts: ["The most ", "salient", " feature of the experiment was the unusually high rate of success."],
    definition: "The most noticeable or important characteristic."
  },
  {
    word: "Salient",
    sentenceParts: ["The historian identified several ", "salient", " differences between the two civilizations."],
    definition: "Particularly significant or relevant."
  },
  {
    word: "Salient",
    sentenceParts: ["The author's most ", "salient", " argument concerned the relationship between education and economic opportunity."],
    definition: "Deserving special attention because of its importance."
  },
  {
    word: "Sporadic",
    sentenceParts: ["", "Sporadic", " rainfall made agricultural production unpredictable throughout the region."],
    definition: "Occurring irregularly and at unpredictable intervals."
  },
  {
    word: "Sporadic",
    sentenceParts: ["The researcher received ", "sporadic", " updates from the international research team."],
    definition: "Happening occasionally rather than consistently."
  },
  {
    word: "Sporadic",
    sentenceParts: ["", "Sporadic", " protests continued throughout the country after the announcement."],
    definition: "Appearing intermittently, with periods of inactivity between occurrences."
  },
  {
    word: "Surmise",
    sentenceParts: ["Based on the available evidence, the historian ", "surmised", " that the settlement had been abandoned voluntarily."],
    definition: "Reached a conclusion through educated guessing rather than certainty."
  },
  {
    word: "Surmise",
    sentenceParts: ["Researchers ", "surmised", " that the unusual behavior resulted from environmental changes."],
    definition: "Formed a theory based on incomplete information."
  },
  {
    word: "Surmise",
    sentenceParts: ["From the author's repeated references to isolation, readers may ", "surmise", " that the protagonist feels disconnected from society."],
    definition: "Infer or suppose something based on clues."
  },
  {
    word: "Transient",
    sentenceParts: ["The economic recovery proved ", "transient", ", lasting only a few months."],
    definition: "Temporary and not permanent."
  },
  {
    word: "Transient",
    sentenceParts: ["The researchers studied ", "transient", " changes in atmospheric pressure."],
    definition: "Lasting for a short period of time."
  },
  {
    word: "Transient",
    sentenceParts: ["The beauty of the sunset was ", "transient", ", disappearing as night approached."],
    definition: "Brief and passing."
  },
  {
    word: "Unprecedented",
    sentenceParts: ["The discovery represented an ", "unprecedented", " advancement in medical technology."],
    definition: "Never having happened or existed before."
  },
  {
    word: "Unprecedented",
    sentenceParts: ["The country experienced ", "unprecedented", " economic growth during the decade."],
    definition: "Greater or more significant than anything previously recorded."
  },
  {
    word: "Unprecedented",
    sentenceParts: ["The ", "unprecedented", " collaboration between the universities produced several important scientific discoveries."],
    definition: "Without any previous example or historical equivalent."
  }
];

let currentPosition = 0;
let visibleCards = cards.map((_, index) => index);
let answerVisible = false;

const sentenceElement = document.querySelector("#sentence");
const cardLabel = document.querySelector("#card-label");
const cardCount = document.querySelector("#card-count");
const setLabel = document.querySelector("#set-label");
const revealButton = document.querySelector("#reveal-button");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const categoryPill = document.querySelector("#category-pill");

function renderCard() {
  const card = cards[visibleCards[currentPosition]];
  answerVisible = false;
  cardLabel.textContent = "SENTENCE";
  sentenceElement.replaceChildren();
  sentenceElement.append(document.createTextNode(card.sentenceParts[0]));
  const boldWord = document.createElement("strong");
  boldWord.textContent = card.sentenceParts[1];
  sentenceElement.append(boldWord);
  sentenceElement.append(document.createTextNode(card.sentenceParts[2]));
  cardCount.textContent = `Card ${currentPosition + 1} of ${visibleCards.length}`;
  setLabel.textContent = `${visibleCards.length} vocabulary flashcards`;
  categoryPill.textContent = card.word.toUpperCase();
  revealButton.textContent = "Show the answer";
  const progress = ((currentPosition + 1) / visibleCards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", String(visibleCards.length));
  progressTrack.setAttribute("aria-valuenow", String(currentPosition + 1));
}

revealButton.addEventListener("click", () => {
  if (!answerVisible) {
    const card = cards[visibleCards[currentPosition]];
    cardLabel.textContent = "DEFINITION";
    sentenceElement.replaceChildren();
    const wordLabel = document.createElement("strong");
    wordLabel.textContent = `${card.word}:`;
    sentenceElement.append(wordLabel, document.createTextNode(` ${card.definition}`));
    revealButton.textContent = "Next card";
    answerVisible = true;
  } else {
    currentPosition = currentPosition === visibleCards.length - 1 ? 0 : currentPosition + 1;
    renderCard();
  }
});

document.querySelector("#shuffle-button").addEventListener("click", () => {
  for (let index = visibleCards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [visibleCards[index], visibleCards[swapIndex]] = [visibleCards[swapIndex], visibleCards[index]];
  }
  currentPosition = 0;
  renderCard();
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLButtonElement) return;
  if (event.key === "Enter" || event.key === " ") revealButton.click();
});

renderCard();
