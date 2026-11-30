/*
  Author: Matthew Parker
  GU username: mparker13
  Course: BMIS 235 - HTML-4
  File: notes.js, shared by the Flashcards, Fill-in-the-Blank, Scenario Practice, and Cheat Sheet pages.
  Reads notes (pasted or uploaded), finds the definitions and sentences in them,
  and keeps the notes saved in this browser so every page uses the same ones.
*/
(function () {
  var KEY = "bl-notes";  // new key, so the Business Law lesson replaces any old saved notes

  // The Business Law final lesson (Modules 19-23), written from the class slides,
  // with the textbook (Anderson's Business Law, chapters 41-44 and 47) for anything the slides only list.
  // "Term: meaning" lines become flashcards. {{answer|wrong|wrong|wrong}} lines become fill-in-the-blanks:
  // the first choice is the right answer, the other three are wrong, all written and checked by hand.
  var SAMPLE = [
    "# M19: Partnerships",
    "Partnership: an association of two or more persons to carry on as co-owners a business for profit",
    "Partnership by estoppel: when a person represents a non-partner as a member of the partnership, so the non-partner is treated as an ostensible partner with apparent authority",
    "Tenancy in partnership: the rule that partnership property belongs to the partnership, not to the individual partners",
    "Charging order: what a creditor of an individual partner must rely on, because the creditor can't reach partnership assets",
    "Dissolution: the event that starts the end of a partnership's existence",
    "Winding up: the process of settling a partnership's affairs after dissolution",
    "Termination: the event that marks the final end of a partnership",
    "Partnership and agency are both consensual and fiduciary, but partners are {{owners|agents|employees|creditors}} while agents are not.",
    "Partnerships are formed by {{agreement|filing with the state|a court decree|a stock subscription}}, express or implied, and a formal written agreement is generally not required.",
    "Minors and mental incompetents can't be partners because they lack {{capacity|capital|a license|authority}}.",
    "The strongest evidence that a partnership exists is the sharing of {{profits and losses|gross returns|skill and labor|a fixed payment}}.",
    "Partnership agreements can be express, implied, or based on {{estoppel|statute|custom|ratification}}.",
    "Partnership authority can be express, customary, or {{apparent|incidental|ratified|statutory}}.",
    "Creditors of an individual partner can't reach partnership assets and must rely on a {{charging order|derivative action|proxy|preemptive right}}.",
    "Suretyship, confession of judgment, and assignment for creditors are {{prohibited transactions|rights of partners|fiduciary duties|causes of dissolution}} for a partner.",
    "Partners owe one another fiduciary duties of loyalty, due care, good faith, and {{fair dealing|secrecy|seniority|profit sharing}}.",
    "Management, inspection of books, and a share of profits are {{rights of partners|prohibited transactions|fiduciary duties|causes of dissolution}}.",
    "A new partner's personal liability is generally limited to liabilities that arise {{after joining the partnership|before joining the partnership|during dissolution|from prohibited transactions}}.",
    "Dissolution is an event, winding up is a {{process|filing|vote|lawsuit}}, and termination is an event.",
    "Death, bankruptcy, illegality, and war cause dissolution by {{law|act of the partners|decree of court|agreement}}.",
    "Insanity, misconduct, and lack of success can lead to dissolution by {{decree of court|law|act of the partners|agreement}}.",
    "When a partnership's assets are distributed, {{firm creditors|partners' capital contributions|partners' advances|the partners pro rata}} are paid first.",
    "After creditors, advances, and capital contributions are paid, remaining assets go to the partners {{pro rata|by seniority|to the managing partner only|to the state}}.",
    "",
    "# M20: Limited Partnerships, LLCs, and LLPs",
    "Limited partnership: a partnership formed by two or more persons that must include one or more general partners and one or more limited partners",
    "General partner: a partner with unlimited personal liability for all of the limited partnership's debts",
    "Limited partner: a partner who generally isn't liable beyond their contribution to the limited partnership",
    "Limited liability company (LLC): a hybrid business organization that's taxed like a partnership but gives its owners limited personal liability, like a corporation",
    "Articles of organization: the document filed with the Secretary of State to form an LLC",
    "Operating agreement: the document that, along with a state enabling statute, governs an LLC",
    "Derivative action: a lawsuit an owner brings on behalf of the business, which limited partners and LLC members can both bring",
    "A limited partnership is formed by filing a {{Certificate of Limited Partnership|set of articles of organization|set of articles of incorporation|set of bylaws}} with the state.",
    "Every limited partnership must have at least one {{general partner|officer|director|outside manager}}.",
    "General partners in a limited partnership have {{unlimited|limited|no|partial}} personal liability for its debts.",
    "A partner's contribution to a limited partnership can be cash, property, or {{services|voting rights|dividends|a charging order}}.",
    "Limited partnership interests are generally assignable and can be subject to a creditor's {{charging order|derivative action|proxy|preemptive right}}.",
    "LLCs did not exist at common law and are created by {{statute|court decisions|custom|the Secretary of State's discretion}}.",
    "An LLC is formed by filing {{articles of organization|a certificate of limited partnership|articles of incorporation|bylaws}} with the Secretary of State.",
    "An LLC is taxed like a {{partnership|corporation|nonprofit|trust}} unless its members vote otherwise.",
    "LLC members may transfer dividend rights, but not {{management rights|dividend rights|their share of profits|their right to distributions}}.",
    "An LLC can be member-managed or managed by {{outside managers|the Secretary of State|its creditors|its limited partners}}.",
    "An operating member of an LLC owes {{fiduciary duties|no duties|duties only to creditors|duties only to the state}} back to the LLC.",
    "",
    "# M21: Corporate Formation",
    "Corporation: a legal entity created under legislative authorization, a non-natural person with a legal identity and rights separate from its shareholders",
    "Articles of incorporation: the document filed with the Secretary of State, with a filing fee, to form a corporation",
    "De jure corporation: a corporation that followed the incorporation procedure, so it has a legal right to exist",
    "De facto corporation: a corporation with a defect too big to ignore, but enough good-faith compliance that it's still recognized as a corporation",
    "Corporation by estoppel: when a party that dealt with a business as a corporation can't deny that the corporation exists",
    "Shareholders: the owners of a corporation",
    "Directors: the policy-level managers of a corporation, who are fiduciaries",
    "Officers: the managers of a corporation, who are agents and fiduciaries",
    "Close corporation: a closely held corporation, often run by the same few people as owners, officers, and directors",
    "S corporation: a corporation with one class of voting common stock and 100 or fewer shareholders that elects to be taxed as a partnership",
    "Ultra vires: when a corporation acts beyond its powers, which lawsuits can be brought to stop",
    "Treasury stock: stock a corporation has bought back",
    "Merger: one corporation absorbs another and takes on its debts",
    "Consolidation: two or more corporations stop existing and combine into a new corporation, which takes on their debts",
    "Asset sale: one corporation buys assets from another without taking on the seller's debts",
    "A corporation is formed by filing {{articles of incorporation|articles of organization|a certificate of limited partnership|an operating agreement}} with the Secretary of State and paying a filing fee.",
    "Based on how well it followed the filing requirements, a corporation may be de jure, de facto, or a corporation by {{estoppel|ratification|merger|consent}}.",
    "Directors are {{policy-level|day-to-day|part-time|honorary}} managers and fiduciaries.",
    "A business corporation is private, but it's sometimes called \"public\" when its stock is {{publicly traded|owned by the government|tax-exempt|held by one family}}.",
    "In the class examples, the City of Spokane is a {{public|quasi-public|private|nonprofit}} corporation.",
    "In the class examples, Avista, a utility, is a {{quasi-public|public|private|professional}} corporation.",
    "Wildrose is incorporated in Washington, so it's a {{foreign|domestic|public|quasi-public}} corporation in Texas.",
    "An S corporation can have {{100|35|500|unlimited}} or fewer shareholders.",
    "An S corporation elects to be taxed as a partnership, so the result is no {{double taxation|limited liability|perpetual life|corporate seal}}.",
    "A nonprofit corporation like the Red Cross is also called {{eleemosynary|quasi-public|ultra vires|de facto}}.",
    "When a corporation acts beyond its powers, it's said to be acting {{ultra vires|de jure|by estoppel|in good faith}}.",
    "Stock that a corporation buys back is called {{treasury stock|preferred stock|common stock|a bond}}.",
    "A corporation can end by voluntary dissolution, a lapse of time, or {{judicial dissolution|issuing preferred stock|a proxy vote|buying treasury stock}}.",
    "In an asset sale, the buying corporation {{does not take on|takes on|must pay half of|becomes a guarantor of}} the seller's debts.",
    "",
    "# M22: Stock and Shareholder Rights",
    "Common stock: stock that votes, receives dividends if declared, and participates in the distribution of capital",
    "Preferred stock: a class of stock with a preference over common stock, usually in dividends or liquidation rights",
    "Cumulative preferred stock: preferred stock whose unpaid dividends from years when they could have been declared carry over to later years",
    "Par value: a minimum acquisition price for stock, an archaic concept eliminated by the Revised Model Business Corporation Act",
    "Book value: a company's net worth (assets minus liabilities) divided by its shares outstanding",
    "Market value: the price of a stock on a stock exchange",
    "Proxy: a single-use written agreement to have someone else vote your stock",
    "Voting trust: a written agreement to have someone else vote your stock that can last for many years",
    "Straight voting: each share votes for each director's seat, so the majority can elect the whole board",
    "Cumulative voting: shareholders can pool their votes so the minority gets some representation on the board",
    "Preemptive right: a shareholder's right to buy newly issued shares to keep the same ownership percentage",
    "Derivative suit: a lawsuit a shareholder brings to enforce a right the corporation itself failed to enforce",
    "Piercing the corporate veil: ignoring the corporate entity and holding the shareholders liable",
    "Common stock shareholders can vote, receive dividends {{if declared|every quarter|before creditors|set by law}}, and inspect the books at reasonable times and places.",
    "Preferred stock usually has a preference over common stock in {{dividends|voting|electing directors|management}} or liquidation rights.",
    "Par value is an archaic concept eliminated by the {{RMBCA~Revised Model Business Corporation Act~RMBCC|UCC|Securities Act of 1933|Statute of Frauds}}.",
    "A company with $1,000,000 in assets, $300,000 in liabilities, and 10,000 shares outstanding has a book value of {{$70~70|$100|$130|$30}} per share.",
    "Corporate debt goes by a variety of names, like bonds, notes, bills, or {{debentures|dividends|proxies|subscriptions}}.",
    "Stock is acquired through a stock subscription agreement or the {{transfer of existing shares|declaration of dividends|filing of articles|exercise of a proxy}}.",
    "A stock subscription agreement must be in writing because of the {{Statute of Frauds|parol evidence rule|business judgment rule|preemptive right}}.",
    "A proxy is single-use, while a {{voting trust|stock subscription|charging order|bond indenture}} may last for many years.",
    "Restrictions on the sale of stock must be noted on the {{face of the stock certificate|corporate minute book only|articles of organization|shareholder's tax return}}.",
    "{{Cumulative~cumulative voting|Straight|Proxy|Preemptive}} voting lets shareholders pool their votes so the minority gets some representation.",
    "The two types of lawsuits available to shareholders are minority shareholder suits and {{derivative suits|class-action dissolutions|ultra vires suits|charging orders}}.",
    "Typical reasons to pierce the corporate veil include the alter ego theory, abuse of the corporate form, and insufficient {{capitalization~corporate capitalization|dividends|voting rights|board meetings}}.",
    "Other exceptions to limited liability include wage claims, unpaid stock subscriptions, and unauthorized {{dividends|proxies|bonds|mergers}}.",
    "",
    "# M23: Corporate Management",
    "Quorum: the number of shareholders needed to conduct a valid meeting",
    "Board of directors: the group with oversight and policy-level authority over a corporation, who are fiduciaries and hire and supervise the officers",
    "Business judgment rule: the rule that protects directors from personal liability for their negligent acts or omissions in exercising corporate governance",
    "Responsible officer doctrine: the rule that corporate officers can be held criminally liable under some statutes when they fail to follow the right regulations",
    "Shareholders vote on ordinary matters, like electing directors, and {{extraordinary~extraordinary matters|emergency|daily|routine}} matters, like a merger or filing for bankruptcy.",
    "Directors hire and supervise the {{officers|shareholders|incorporators|promoters}}.",
    "The qualifications of directors are set by statute, the articles of incorporation, or the {{bylaws|operating agreement|certificate of limited partnership|stock certificate}}.",
    "Actions against directors are normally based on a violation of {{fiduciary duties|the Statute of Frauds|preemptive rights|the quorum rule}}.",
    "Officers handle the {{day-to-day~day to day|policy-level|long-term|ceremonial}} management of the corporation and report to the board of directors.",
    "Officers are fiduciaries and {{agents|owners|incorporators|limited partners}} of the corporation.",
    "Directors and officers are generally not liable to third persons, except for personal tortious actions, fraud, and violations of the {{Securities Act of 1933|Statute of Frauds|parol evidence rule|UCC}}."
  ].join("\n");

  // Scenario practice: short business situations. The first choice is the right answer.
  // Every scenario follows a rule from the slides, named in "why".
  var SCENARIOS = [
    { module: "M19: Partnerships", situation: "Ana and Ben run a food truck together. They make decisions together and split the profits and losses 50/50, but they never signed anything.",
      question: "Is there a partnership?",
      choices: ["Yes. A partnership can be formed by an implied agreement, and sharing profits and losses is the strongest evidence of one.",
                "No. A partnership needs a formal written agreement.",
                "No. A partnership doesn't exist until it files with the state.",
                "Only if they also share gross returns."],
      why: "Partnerships are formed by agreement, express or implied, and a formal written agreement is generally not required. Sharing profits and losses is the strongest evidence of a partnership." },
    { module: "M19: Partnerships", situation: "Carla lends money to Dev's landscaping business. In return, Dev pays her a fixed $500 a month. Carla has no say in how the business is run.",
      question: "Is Carla Dev's partner?",
      choices: ["No. A fixed payment isn't evidence of a partnership, and she has no control.",
                "Yes. Anyone who puts money into a business is a partner.",
                "Yes. A fixed payment is the strongest evidence of a partnership.",
                "Yes, but only a limited partner."],
      why: "A fixed payment is not evidence of a partnership. Control and sharing profits and losses are." },
    { module: "M19: Partnerships", situation: "Ed tells a supplier that his friend Fay is his business partner, but she isn't. The supplier extends credit to the business because of it.",
      question: "How does the law treat Fay?",
      choices: ["As an ostensible partner, under partnership by estoppel, with apparent authority.",
                "As a stranger with no connection to the business.",
                "As a limited partner.",
                "As an employee of the partnership."],
      why: "If a person represents a non-partner as a member of the partnership, that creates a partnership by estoppel, and the ostensible partner has apparent authority." },
    { module: "M19: Partnerships", situation: "Gina is a partner in a lawn care partnership. She owes $10,000 on her personal credit card, and the card company wants to seize the partnership's mower.",
      question: "Can the card company take the mower?",
      choices: ["No. Partnership property belongs to the partnership, so Gina's creditor has to rely on a charging order.",
                "Yes. Each partner personally owns a share of every partnership asset.",
                "Yes, as long as the mower is worth less than the debt.",
                "Only if the other partners vote to allow it."],
      why: "Under tenancy in partnership, the property belongs to the partnership, not to individual partners. Creditors of an individual partner can't reach partnership assets and must rely on a charging order." },
    { module: "M19: Partnerships", situation: "Hal joins a partnership in June. A debt the partnership took on in March goes unpaid.",
      question: "Is Hal personally liable for the March debt?",
      choices: ["Generally no. A new partner's personal liability is generally limited to liabilities that arise after joining.",
                "Yes. Every partner is personally liable for every partnership debt, no matter when it arose.",
                "Yes, but only for half of it.",
                "Only if he signed the original loan."],
      why: "A new partner's personal liability is generally limited to liabilities arising after joining the partnership." },
    { module: "M19: Partnerships", situation: "One of the three partners in a small accounting firm dies.",
      question: "What kind of dissolution is this?",
      choices: ["Dissolution by law.", "Dissolution by act of the partners.", "Dissolution by decree of court.", "It isn't a cause of dissolution."],
      why: "Illegality, death, bankruptcy, and war cause dissolution by law." },
    { module: "M19: Partnerships", situation: "A partnership is winding up. It owes $50,000 to a bank, a partner lent the firm $10,000, and the partners each contributed capital.",
      question: "Who gets paid first?",
      choices: ["The bank, as a firm creditor.", "The partner who lent the firm money.", "The partners' capital contributions.", "Everyone is paid at the same time, pro rata."],
      why: "The priority of distribution is firm creditors, then partners' advances, then contributions of capital, and then the remaining assets go to the partners pro rata." },

    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Jo is a limited partner who put $20,000 into a real estate limited partnership. A flood ruins the building, and the partnership owes $500,000 more than it has.",
      question: "What can the creditors collect from Jo personally?",
      choices: ["Generally nothing beyond her $20,000 contribution.", "All $500,000, since every partner is fully liable.", "An equal share of the $500,000.", "Whatever the general partner can't pay."],
      why: "Limited partners are generally not liable beyond their limited partnership contributions." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Kim is the general partner of that same limited partnership.",
      question: "Is Kim personally liable for its debts?",
      choices: ["Yes. General partners have personal liability for all the limited partnership's debts.", "No. Only the limited partners are liable.", "Only up to what Kim contributed.", "No, because it's a limited partnership."],
      why: "General partners have unlimited personal liability for all limited partnership debts." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Lee is starting a business. He wants limited personal liability and doesn't want the business's profits taxed twice.",
      question: "Which of these fits best?",
      choices: ["An LLC.", "A general partnership.", "A regular C corporation.", "Doing business with no formal organization."],
      why: "An LLC gives its owners limited liability like a corporation and is taxed like a partnership, so there's no double taxation." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Max, an LLC member, sells his interest to Nia. Nia wants to start voting on how the LLC is run.",
      question: "What did Nia get?",
      choices: ["Dividend rights, but not management rights.", "Dividend rights and management rights.", "Management rights only.", "Nothing, because LLC interests can't be transferred."],
      why: "LLC members may transfer dividend rights, but not management rights." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "One member of a four-member LLC dies.",
      question: "What happens to the LLC?",
      choices: ["It dissolves unless the remaining members elect to continue it.", "It automatically becomes a corporation.", "Nothing. An LLC can never dissolve.", "The member's heirs automatically become managers."],
      why: "Like partnerships, LLCs dissolve on the death, resignation, or bankruptcy of a member, unless the remaining members elect to continue." },

    { module: "M21: Corporate Formation", situation: "The founders of Spokane Tech follow the incorporation procedure exactly, file the articles of incorporation, and pay the fee.",
      question: "What kind of corporation is it?",
      choices: ["De jure.", "De facto.", "Corporation by estoppel.", "Ultra vires."],
      why: "If the procedure for incorporation has been followed, the corporation has a legal right to exist and is called a corporation de jure." },
    { module: "M21: Corporate Formation", situation: "Don and Sherie own Wildrose. They're also its only officers and directors, and the board room is their kitchen table.",
      question: "What kind of corporation is Wildrose?",
      choices: ["A close (closely held) corporation.", "A public corporation.", "A quasi-public corporation.", "A professional corporation."],
      why: "That's the class example of a close corporation: the same people are the owners, officers, and directors." },
    { module: "M21: Corporate Formation", situation: "A family company has 12 shareholders and one class of voting common stock. It wants to avoid double taxation.",
      question: "What can it do?",
      choices: ["Make an S election to be taxed as a partnership.", "Nothing. Every corporation is taxed twice.", "Issue preferred stock.", "Become a foreign corporation."],
      why: "An S corporation has one class of voting common stock and 100 or fewer shareholders, and elects to be taxed as a partnership, so there's no double taxation." },
    { module: "M21: Corporate Formation", situation: "A corporation's articles limit it to running restaurants, but the board starts operating a casino.",
      question: "What is the corporation doing?",
      choices: ["Acting ultra vires, and a lawsuit can be brought to stop it.", "Acting de facto.", "Using its preemptive rights.", "Making an asset sale."],
      why: "When a corporation acts beyond its powers, it's acting ultra vires, and lawsuits can be brought to stop the activity." },
    { module: "M21: Corporate Formation", situation: "Company A absorbs Company B. Afterward, B's old creditors come to A for payment.",
      question: "Does A have to pay B's debts?",
      choices: ["Yes. In a merger, the surviving corporation takes on the other's debts.", "No. Debts disappear in a merger.", "Only if B's creditors vote to allow it.", "No. Only the shareholders of B are liable."],
      why: "In a merger, one corporation absorbs another and takes on its debts." },
    { module: "M21: Corporate Formation", situation: "Smart Co. buys a few machines from Hopeless Co., which is insolvent. Hopeless's creditors then go after Smart Co.",
      question: "Is Smart Co. liable for Hopeless's debts?",
      choices: ["Generally no. In an asset sale, the buyer doesn't take on the seller's debts.", "Yes. Buying any assets means taking on all the debts.", "Yes, but only up to the price of the machines.", "Only if Smart Co. is a foreign corporation."],
      why: "In an asset sale, the buyer gets the assets it purchased without the seller's debts." },
    { module: "M21: Corporate Formation", situation: "Wildrose is incorporated in Washington and opens an office in Texas.",
      question: "What is Wildrose in Texas?",
      choices: ["A foreign corporation.", "A domestic corporation.", "A public corporation.", "A de facto corporation."],
      why: "A corporation is domestic in the state where it's incorporated and foreign in other states." },

    { module: "M22: Stock and Shareholder Rights", situation: "A company has $500,000 in assets, $200,000 in liabilities, and 5,000 shares outstanding.",
      question: "What's its book value per share?",
      choices: ["$60", "$100", "$140", "$40"],
      why: "Book value is net worth divided by shares outstanding: ($500,000 - $200,000) / 5,000 = $60 per share." },
    { module: "M22: Stock and Shareholder Rights", situation: "A company has 1,000 shares, and Shareholder A owns 200 of them. The company issues 1,000 more shares.",
      question: "How many new shares can A buy with preemptive rights?",
      choices: ["Up to 200, to keep 20% ownership.", "Up to 1,000.", "None. Preemptive rights only apply to preferred stock.", "Up to 100."],
      why: "Preemptive rights let a shareholder buy enough new shares to keep the same ownership percentage. A owns 20%, and 20% of 1,000 is 200." },
    { module: "M22: Stock and Shareholder Rights", situation: "Five shareholders each own 200 shares. Three vote together as the majority and two as the minority, and they're electing 5 directors.",
      question: "Under cumulative voting, what can the minority do?",
      choices: ["Pool their votes to elect 2 of the 5 directors.", "Nothing. The majority elects all 5 directors.", "Elect 3 directors.", "Block the election."],
      why: "With cumulative voting, the minority's 2,000 votes elect 2 directors, so the minority has a voice. Under straight voting, the majority would elect all 5." },
    { module: "M22: Stock and Shareholder Rights", situation: "Owen runs a risky business through a corporation he started with $500. He pays personal bills from the corporate account and treats the company as himself.",
      question: "What can a court do when the corporation can't pay its debts?",
      choices: ["Pierce the corporate veil and hold Owen personally liable.", "Nothing. A shareholder is never liable for corporate debts.", "Only dissolve the corporation.", "Make the corporation's creditors pay Owen."],
      why: "Typical reasons to pierce the corporate veil include the alter ego theory, abuse of the corporate form, and insufficient capitalization." },
    { module: "M22: Stock and Shareholder Rights", situation: "Pam can't attend this year's shareholder meeting and wants her brother to vote her shares at just that meeting.",
      question: "What does she need?",
      choices: ["A proxy, in writing.", "A voting trust.", "A stock subscription agreement.", "Nothing. Her brother can just show up and vote."],
      why: "Agreements to have someone else vote your stock must be in writing. Proxies are single use, while voting trusts may last for many years." },
    { module: "M22: Stock and Shareholder Rights", situation: "A corporation hasn't enforced its claim against a director who took a corporate opportunity. A shareholder steps in and sues on the corporation's behalf.",
      question: "What kind of lawsuit is this?",
      choices: ["A shareholder derivative suit.", "A minority shareholder suit for unpaid dividends.", "An ultra vires suit.", "A charging order."],
      why: "In a derivative suit, a shareholder enforces a right the corporation failed to enforce, and any recovery goes to the corporation." },

    { module: "M23: Corporate Management", situation: "In the 1980s, Coca-Cola's leaders made a good-faith decision to change the formula, and it flopped. Shareholders want to hold the directors personally liable.",
      question: "What protects the directors?",
      choices: ["The business judgment rule.", "The responsible officer doctrine.", "Preemptive rights.", "Nothing. Directors are always liable for bad decisions."],
      why: "The business judgment rule protects directors from personal liability for negligent acts or omissions in exercising corporate governance. The class examples were the Ford Edsel and Coke in the '80s." },
    { module: "M23: Corporate Management", situation: "Only a handful of shareholders show up to the annual meeting, fewer than the bylaws require.",
      question: "Can they hold a valid vote?",
      choices: ["No. Without a quorum, they can't conduct a valid meeting.", "Yes. Any shareholders who show up can vote.", "Yes, but only on extraordinary matters.", "Only if the directors approve."],
      why: "A quorum is the number of shareholders needed to conduct a valid meeting." },
    { module: "M23: Corporate Management", situation: "The board wants to merge the corporation with a competitor.",
      question: "Do the shareholders get a vote?",
      choices: ["Yes. A merger is an extraordinary matter that shareholders vote on.", "No. Shareholders only vote on the company's name.", "No. Mergers are an officer's day-to-day decision.", "Only preferred shareholders vote."],
      why: "Shareholders vote on ordinary matters, like electing directors, and extraordinary matters, like a merger, a consolidation, or filing for bankruptcy." },
    { module: "M23: Corporate Management", situation: "A corporate officer lies to a supplier to get a shipment on credit.",
      question: "Can the supplier hold the officer personally liable?",
      choices: ["Yes. Fraud is an exception to the general rule that officers aren't liable to third persons.", "No. Officers are never liable to third persons.", "No. Only the shareholders are liable.", "Only if the board approves."],
      why: "Directors and officers generally aren't liable to third persons, except for personal tortious actions, fraud, and violations of the Securities Act of 1933." },
    { module: "M23: Corporate Management", situation: "A plant's top officer ignores federal regulations that the officer was responsible for following.",
      question: "Can the officer face criminal charges?",
      choices: ["Yes, under the responsible officer doctrine.", "No. Only the corporation can be charged.", "No, because of the business judgment rule.", "Only if a shareholder files a derivative suit."],
      why: "Under the responsible officer doctrine, corporate officers can be held criminally liable under some federal and state statutes when they fail to follow appropriate regulations." }
  ];

  var NO_TERM_START = ["when", "if", "because", "since", "while", "to", "in", "on", "for", "after", "before", "so", "and", "but", "or",
    "with", "as", "at", "by", "from", "it", "this", "that", "these", "those", "they", "there", "he", "she", "we", "you", "i", "one", "each", "every", "some"];

  function norm(s) { return s.toLowerCase().replace(/[`"'“”‘’]/g, "").replace(/[.,;:!?]+$/, "").replace(/\s+/g, " ").trim(); }

  function cleanLine(line) {
    return line
      .replace(/^\s*(#{1,6}\s+|[-*•●◦–>]+\s+|\d+[.)]\s+|[a-z][.)]\s+)/i, "")
      .replace(/\*\*|__/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function goodTerm(t) {
    t = t.trim();
    if (!t || t.length > 50) return false;
    var first = t.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "");
    if (NO_TERM_START.indexOf(first) !== -1) return false;
    if (/[.!?]$/.test(t)) return false;
    if (t.split(/\s+/).length > 6) return false;
    if (/^https?$/i.test(t)) return false;
    return true;
  }
  function tidyTerm(t) { return t.trim().replace(/^(the|a|an)\s+/i, "").replace(/^["'`]|["'`]$/g, ""); }
  function dedupe(defs) {
    var seen = {};
    return defs.filter(function (d) { var k = norm(d.term); if (seen[k]) return false; seen[k] = true; return true; });
  }

  // {{answer|wrong|wrong}} -> just the answer, for showing the sentence normally
  var BLANK = /\{\{([^|}]+)((?:\|[^|}]+)*)\}\}/;
  function plain(s) { return s.replace(/\{\{([^|}]+)(?:\|[^|}]+)*\}\}/g, function (m, a) { return a.split("~")[0]; }); }

  // finds definitions ("Term: meaning" or "Term is meaning"), full sentences,
  // and hand-written blanks ({{answer|wrong|wrong}})
  function parse(text) {
    var defs = [], sentences = [], blanks = [];
    text.split(/\r?\n/).forEach(function (raw) {
      var isHeading = /^\s*#{1,6}\s/.test(raw);
      var line = cleanLine(raw);
      if (!line || isHeading) return;
      var marked = line.indexOf("{{") !== -1;

      // "Term: definition", "Term - definition", "Term = definition"
      var m = marked ? null : line.match(/^([^:=]{1,50}?)\s*(?::|\s[-–—]\s|\s=\s)\s*(.{8,})$/);
      if (m && goodTerm(m[1]) && !/^\/\//.test(m[2])) { defs.push({ term: tidyTerm(m[1]), def: m[2].trim(), source: line }); return; }

      // "Term is/are/means/refers to definition"
      m = marked ? null : line.match(/^(.{1,45}?)\s+(is|are|means|refers to|stands for)\s+(.{8,})$/i);
      if (m && goodTerm(m[1]) && m[1].split(/\s+/).length <= 4) {
        defs.push({ term: tidyTerm(m[1]), def: m[3].replace(/[.]$/, "").trim(), verb: m[2].toLowerCase(), source: line });
        return;
      }

      // otherwise split into sentences
      line.replace(/([.!?])\s+(?=[A-Z<"`({])/g, "$1\n").split("\n").forEach(function (raw) {
        var s = plain(raw).trim();
        var words = s.split(/\s+/).length;
        if (words < 5 || words > 45) return;
        sentences.push(s);
        var b = raw.match(BLANK);
        if (b) {
          var quote = plain(raw.replace(BLANK, "\u0000")).replace("\u0000", "_____").trim();
          var alts = b[1].split("~").map(function (w) { return w.trim(); });
          blanks.push({ sentence: s.replace(b[1], alts[0]), quote: quote.replace(b[1], alts[0]), answer: alts[0], accept: alts,
            wrong: b[2].split("|").slice(1).map(function (w) { return w.trim(); }) });
        }
      });
    });
    return { defs: dedupe(defs), sentences: sentences, blanks: blanks };
  }

  // reads uploaded files as text. done(texts, skippedNames)
  function readFiles(files, done) {
    var list = Array.prototype.slice.call(files);
    if (!list.length) { done([], []); return; }
    var texts = [], skipped = [], left = list.length;
    function finish() { if (--left === 0) done(texts, skipped); }
    list.forEach(function (f) {
      var ok = /\.(txt|md|markdown|html?|css|csv)$/i.test(f.name) || /^text\//.test(f.type);
      if (!ok) { skipped.push(f.name); finish(); return; }
      var r = new FileReader();
      r.onload = function () {
        var t = String(r.result);
        if (/\.html?$/i.test(f.name)) {
          var doc = new DOMParser().parseFromString(t, "text/html");
          Array.prototype.forEach.call(doc.querySelectorAll("script, style, nav"), function (x) { x.remove(); });
          Array.prototype.forEach.call(doc.querySelectorAll("p, li, h1, h2, h3, h4, div, br, tr, pre"), function (x) { x.appendChild(doc.createTextNode("\n")); });
          t = doc.body ? doc.body.textContent : t;
        }
        texts.push(t.replace(/\n{3,}/g, "\n\n").trim());
        finish();
      };
      r.onerror = function () { skipped.push(f.name); finish(); };
      r.readAsText(f);
    });
  }

  // splits notes at headings ("# Chapter 4") and parses each part, for the Cheat Sheet
  function sections(text) {
    var out = [], cur = { heading: "", lines: [] };
    text.split(/\r?\n/).forEach(function (raw) {
      var h = raw.match(/^\s*#{1,6}\s+(.+?)\s*#*\s*$/);
      if (h) {
        if (cur.lines.join("").trim()) out.push(cur);
        cur = { heading: h[1].trim(), lines: [] };
      } else {
        cur.lines.push(raw);
      }
    });
    if (cur.lines.join("").trim()) out.push(cur);
    return out.map(function (sec) {
      var p = parse(sec.lines.join("\n"));
      return { heading: sec.heading, defs: p.defs, facts: p.sentences };
    }).filter(function (sec) { return sec.defs.length || sec.facts.length; });
  }

  // what you missed in the quiz or are still learning in the flashcards, so the Cheat Sheet can flag it
  var MISSED_KEY = "bl-missed";
  function missed() { try { return JSON.parse(localStorage.getItem(MISSED_KEY) || "[]"); } catch (e) { return []; } }
  function setMissed(list) { try { localStorage.setItem(MISSED_KEY, JSON.stringify(list)); } catch (e) {} }
  function markMissed(key) { key = norm(key); var l = missed(); if (l.indexOf(key) === -1) { l.push(key); setMissed(l); } }
  function clearMissed(key) { key = norm(key); setMissed(missed().filter(function (k) { return k !== key; })); }
  function clearAllMissed() { setMissed([]); }

  function save(text) { try { localStorage.setItem(KEY, text); } catch (e) {} }
  function saved() {
    try { var v = localStorage.getItem(KEY); return v === null ? SAMPLE : v; } catch (e) { return SAMPLE; }
  }

  window.Notes = { SAMPLE: SAMPLE, SCENARIOS: SCENARIOS, parse: parse, plain: plain, sections: sections, readFiles: readFiles, save: save, saved: saved, norm: norm,
    missed: missed, markMissed: markMissed, clearMissed: clearMissed, clearAllMissed: clearAllMissed };
})();
