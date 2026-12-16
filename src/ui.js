// The screen's own working state (which view is open, the question number, the reflection in progress).
// It is one shared object so every module can read it and none has to reassign an imported variable.
import { S } from './state.js';
export const ui={view:S.ready?'today':'welcome',qi:0,reflect:{moods:[null,null,null],note:''},coach:null,mine:{title:'',small:'',doing:null,mode:'full',moods:[null,null,null],note:'',msg:'',err:''},modal:null,undo:null,msg:'',installEvt:null,render(){}};
