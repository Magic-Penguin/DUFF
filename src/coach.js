// The short reply shown after a reflection.
import { MOODS, PNAME } from './data.js';
import { S } from './state.js';

export function template(c,mode,m,note){
  const d=m[2]-m[0],b=MOODS[m[0]].toLowerCase(),a=MOODS[m[2]].toLowerCase();
  let msg=d>=2?`You went from “${b}” to “${a}”. That gap is the whole point — the fear was bigger than the thing itself.`
    :d===1?`Started at “${b}”, finished at “${a}”. Small shift, real progress. It gets easier every rep.`
    :d===0?`You felt about the same the whole way through, and that’s normal. Showing up still counts — the next one will feel different.`
    :`This one was rough, and you did it anyway. That’s exactly how ${PNAME[c.pillar].toLowerCase()} gets built.`;
  if(S.path==='explorer')msg=d>0?`You went from “${b}” to “${a}”. You know something now that you didn’t before you tried.`
    :d===0?`You felt about the same the whole way through, and that’s fine. Not every discovery is loud — you still went and looked.`
    :`This one wasn’t what you hoped, and finding that out still counts as exploring.`;
  if(note)msg+=` Hold on to what you noticed — it’ll help next time.`;
  const tip=mode==='small'?'Next time: try the full challenge. You’ve already done the hardest part, which is starting.':'Next time: notice the moment right before you act. That’s the moment you’re training.';
  const explore=mode==='small'?'Next time: try the full challenge and see what else is there.':'Next time: pick the option you know the least about.';
  return msg+'\n\n'+(S.path==='explorer'?explore:tip);
}

// The reply after facing one of your own challenges.
export function mineReply(m,mode){
  const d=m[2]-m[0],b=MOODS[m[0]].toLowerCase(),a=MOODS[m[2]].toLowerCase();
  const msg=d>=2?`You went from “${b}” to “${a}”. Look at that: the dread was bigger than the thing itself.`
    :d===1?`You started at “${b}” and finished at “${a}”. That’s a real shift for something you’d been putting off.`
    :d===0?`You felt about the same the whole way through. That’s normal. The hard part was starting, and you did.`
    :`It was harder than you hoped, and you still did it. That takes something.`;
  if(S.path==='explorer'){const e=d>=2?`You went from “${b}” to “${a}”. Now you know what it’s like, and the unknown got a lot smaller.`
    :d===1?`You started at “${b}” and finished at “${a}”. You went and looked, and that’s how new things stop being unknown.`
    :d===0?`You felt about the same the whole way through, and that’s fine. You know something now that you didn’t before.`
    :`It wasn’t what you hoped, and finding that out still counts as exploring.`;
    return e+(mode==='small'?'\n\nThat was the small first step. It stays on your list until you do the whole thing, and that will feel closer now.':'\n\nYou can cross that one off.')}
  return msg+(mode==='small'?'\n\nThat was the small first step. It stays on your list until you do the whole thing, and that will feel closer now.':'\n\nYou can be proud of that one.');
}
