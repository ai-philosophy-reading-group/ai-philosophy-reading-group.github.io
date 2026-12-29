/* EDIT THIS FILE for routine updates. See README.md for copy/paste examples.
   Dates: YYYY-MM-DD. Times are Eastern. Empty optional fields are hidden. */
window.GROUP = {
  currentSemester: 'fall-2026',
  // Public organizer names, affiliations, and department profile links.
  organizers: [
    { name: 'Ruiting Jiang', affiliation: 'University of Notre Dame', profile: 'https://philosophy.nd.edu/people/graduate-students/ruiting-jiang/' },
    { name: 'Minzhe Li', affiliation: 'University of Pittsburgh', profile: 'https://www.philosophy.pitt.edu/people/ant-42' }
  ],
  semesters: [{
    id: 'fall-2026', label: 'Fall 2026', theme: 'Interpretability & AI Safety',
    scheduleNote: '',
    meetings: [{
      date: '2026-10-10', start: '13:00', end: '14:00', first: true,
      topic: 'Why Interpretability?',
      handout: 'handout-2026-10-10.pdf',
      description: 'The session will begin with a discussion of logistics and the format of the reading group, followed by an informal discussion of the two introductory readings.',
      notes: 'These readings are a starting point for discussing what interpretability research is trying to accomplish, why it might matter for AI safety, and some potential limitations of interpretability-based approaches.',
      leader: '', location: '', meetingUrl: '',
      readings: [
        {title: 'The Urgency of Interpretability', url: 'https://darioamodei.com/post/the-urgency-of-interpretability'},
        {title: 'Interpretability Will Not Reliably Find Deceptive AI', url: 'https://www.alignmentforum.org/posts/PwnadG4BFjaER3MGf/interpretability-will-not-reliably-find-deceptive-ai'}
      ]
    }, {
      date: '2026-10-17', start: '13:00', end: '14:30', week: 1,
      topic: 'The Linear Representation Hypothesis and the Geometry of Large Language Models',
      presenter: 'Minzhe Li',
      handout: 'handout-2026-10-17.pdf',
      readings: [
        {title: 'The Linear Representation Hypothesis and the Geometry of Large Language Models', url: 'http://arxiv.org/abs/2311.03658'}
      ]
    }, {
      date: '2026-10-24', start: '13:00', end: '14:30', week: 2,
      topic: 'Toy Models of Superposition',
      presenter: 'Ruiting Jiang',
      description: 'We discussed Sections 1–4 of Toy Models of Superposition.',
      handout: 'handout-2026-10-24.pdf',
      handoutLabel: 'Download slides (PDF)',
      readings: [
        {title: 'Toy Models of Superposition', url: 'https://arxiv.org/abs/2209.10652'}
      ]
    }, {
      date: '2026-10-31', start: '13:00', end: '14:30', week: 3,
      topic: 'Superposition and Sparse Autoencoders',
      presenter: 'Minzhe Li and Ruiting Jiang',
      handouts: [
        {file: 'superposition-part-2-2026-10-31.pdf', title: 'Download Toy Models of Superposition — Part II (PDF)'},
        {file: 'sae-slides-2026-10-31.pdf', title: 'Download Sparse Autoencoders slides (PDF)'}
      ],
      description: 'Minzhe Li will present the remaining sections of Toy Models of Superposition. Ruiting Jiang will then present Sparse Autoencoders Find Highly Interpretable Features in Language Models.',
      readings: [
        {title: 'Toy Models of Superposition (remaining sections)', url: 'https://arxiv.org/abs/2209.10652'},
        {title: 'Sparse Autoencoders Find Highly Interpretable Features in Language Models', url: 'https://arxiv.org/abs/2309.08600'}
      ]
    }, {
      date: '2026-11-07', start: '13:00', end: '14:30', week: 4,
      topic: 'Scaling Monosemanticity',
      presenter: 'Minzhe Li',
      handouts: [
        {file: 'scaling-monosemanticity-2026-11-07.pdf', title: 'Download Scaling Monosemanticity materials (PDF)'}
      ],
      readings: [
        {title: 'Scaling Monosemanticity', url: 'https://arxiv.org/abs/2605.29358'}
      ]
    }, {
      date: '2026-11-14', start: '13:00', end: '14:30', week: 5,
      topic: 'Steering Language Models With Activation Engineering',
      presenter: 'Ruiting Jiang',
      handouts: [{file: 'actadd-2026-11-14.pdf', title: 'Download Activation Engineering materials (PDF)'}],
      readings: [
        {title: 'Steering Language Models With Activation Engineering', url: 'https://arxiv.org/abs/2308.10248'}
      ]
    }, {
      date: '2026-11-21', isBreak: true,
      topic: 'No meeting — PSA break',
      description: 'Break for the Philosophy of Science Association meeting.',
      readings: []
    }, {
      date: '2026-11-28', start: '13:00', end: '14:30', week: 7,
      topic: 'Circuit Tracing: Revealing Computational Graphs in Language Models',
      presenter: 'Minzhe Li',
      handouts: [{file: 'circuit-tracing-2026-11-28.pdf', title: 'Download Circuit Tracing materials (PDF)'}],
      readings: [
        {title: 'Circuit Tracing: Revealing Computational Graphs in Language Models', url: 'https://transformer-circuits.pub/2025/attribution-graphs/methods.html'}
      ]
    }, {
      date: '2026-12-05', start: '13:00', end: '14:30', week: 8,
      topic: 'On the Biology of a Large Language Model',
      presenter: 'Caitlin',
      readings: [
        {title: 'On the Biology of a Large Language Model', url: 'https://transformer-circuits.pub/2025/attribution-graphs/biology.html'}
      ]
    }, {
      date: '2026-12-12', start: '13:00', end: '14:30', week: 9,
      topic: 'Verbalizable Representations Form a Global Workspace in Language Models',
      presenter: 'John',
      readings: [
        {title: 'Verbalizable Representations Form a Global Workspace in Language Models', url: 'https://arxiv.org/abs/2607.15495'}
      ]
    }, {
      date: '2026-12-19', start: '13:00', end: '14:30', week: 10,
      topic: 'Universal and Transferable Adversarial Attacks on Aligned Language Models',
      presenter: 'Ruiting Jiang',
      handouts: [{file: 'adversarial-attacks-slides-2026-12-19.pdf', title: 'Download presentation slides (PDF)'}],
      readings: [
        {title: 'Universal and Transferable Adversarial Attacks on Aligned Language Models', url: 'https://arxiv.org/abs/2307.15043'}
      ]
    }, {
      date: '2026-12-26', isBreak: true,
      topic: 'No meeting — winter break',
      description: 'The reading group is taking a two-week break. Meetings resume on January 9, 2027.',
      readings: []
    }, {
      date: '2027-01-02', isBreak: true,
      topic: 'No meeting — winter break',
      description: 'The reading group is taking a two-week break. Meetings resume on January 9, 2027.',
      readings: []
    }, {
      date: '2027-01-09', start: '13:00', end: '14:30', week: 13,
      topic: 'Constitutional Classifiers',
      presenter: 'Fangjing',
      readings: [
        {title: 'Constitutional Classifiers++: Efficient Production-Grade Defenses against Universal Jailbreaks', url: 'http://arxiv.org/abs/2601.04603'},
        {title: 'Constitutional Classifiers: Defending against Universal Jailbreaks across Thousands of Hours of Red Teaming', url: 'http://arxiv.org/abs/2501.18837'}
      ]
    }],
    readingGroups: [
      {topic: 'Representations and geometry', papers: [
        {title: 'The Linear Representation Hypothesis and the Geometry of Large Language Models', url: 'https://arxiv.org/abs/2311.03658'}]},
      {topic: 'Superposition and feature representations', papers: [
        {title: 'Toy Models of Superposition', url: 'https://arxiv.org/abs/2209.10652'},
        {title: 'Sparse Autoencoders Find Highly Interpretable Features in Language Models', url: 'https://arxiv.org/abs/2309.08600'},
        {title: 'Scaling Monosemanticity', url: 'https://arxiv.org/abs/2605.29358'}]},
      {topic: 'Steering and intervention', papers: [
        {title: 'Steering Language Models With Activation Engineering', url: 'https://arxiv.org/abs/2308.10248'}]},
      {topic: 'Mechanistic interpretability / circuit tracing', papers: [
        {title: 'Circuit Tracing: Revealing Computational Graphs in Language Models', url: 'https://transformer-circuits.pub/2025/attribution-graphs/methods.html'},
        {title: 'On the Biology of a Large Language Model', url: 'https://transformer-circuits.pub/2025/attribution-graphs/biology.html'}]},
      {topic: 'Representations and global workspace', papers: [
        {title: 'Verbalizable Representations Form a Global Workspace in Language Models', url: 'https://arxiv.org/abs/2607.15495'}]},
      {topic: 'Adversarial attacks and AI safety', papers: [
        {title: 'Universal and Transferable Adversarial Attacks on Aligned Language Models', url: 'https://arxiv.org/abs/2307.15043'}]},
      {topic: 'Constitutional classifiers', papers: [
        {title: 'Constitutional Classifiers++: Efficient Production-Grade Defenses against Universal Jailbreaks', url: 'https://arxiv.org/abs/2601.04603'},
        {title: 'Constitutional Classifiers: Defending against Universal Jailbreaks across Thousands of Hours of Red Teaming', url: 'https://arxiv.org/abs/2501.18837'}]},
      {topic: 'Debate and scalable oversight', papers: [
        {title: 'AI Safety via Debate', url: 'https://arxiv.org/abs/1805.00899'},
        {title: 'Debating with More Persuasive LLMs Leads to More Truthful Answers', url: 'https://arxiv.org/abs/2402.06782'}]}
    ]
  }]
};
