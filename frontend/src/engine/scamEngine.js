import scamRules from '../data/scam-rules.json';

export function checkScam(text) {
  if (!text) return { isScam: false };

  const lowerText = text.toLowerCase();
  
  let matchedRule = null;
  let highestSeverity = -1; // 2: CRITICAL, 1: HIGH, 0: MEDIUM

  const severityMap = {
    'CRITICAL': 2,
    'HIGH': 1,
    'MEDIUM': 0
  };

  for (const rule of scamRules) {
    for (const keyword of rule.keywords) {
      if (lowerText.includes(keyword.toLowerCase())) {
        const sevVal = severityMap[rule.severity] || 0;
        if (sevVal > highestSeverity) {
          highestSeverity = sevVal;
          matchedRule = rule;
        }
      }
    }
  }

  if (matchedRule) {
    return {
      isScam: true,
      severity: matchedRule.severity,
      ruleId: matchedRule.id,
      category: matchedRule.category,
      message: matchedRule.message['en'] || Object.values(matchedRule.message)[0], // Simplified for now, the UI will translate if possible
      tip: matchedRule.tip['en'] || Object.values(matchedRule.tip)[0]
    };
  }

  return { isScam: false };
}
