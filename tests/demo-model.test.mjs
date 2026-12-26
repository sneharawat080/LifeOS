import test from 'node:test';
import assert from 'node:assert/strict';
import {seed,stats,dateKey,previousDays,toggleHabit,saveCheckin,updateGoal} from '../src/demo-model.js';
const now=new Date(2026,11,26,13);
test('seed is date-relative and stats are derived',()=>{const d=seed(now),s=stats(d,now);assert.equal(s.completed,2);assert.equal(s.total,5);assert.equal(s.habits,1);assert.equal(s.focus,100);assert.equal(previousDays().length,7);assert.equal(dateKey(now),'2026-12-26');});
test('habit toggle can undo and data is immutable',()=>{const d=seed(now),day=dateKey(now),a=toggleHabit(d,'h1',day);assert.equal(stats(a,now).habits,2);assert.equal(stats(toggleHabit(a,'h1',day),now).habits,1);assert.equal(stats(d,now).habits,1);});
test('check-in updates a date rather than duplicating',()=>{const d=seed(now),day=dateKey(now),a=saveCheckin(d,{day,mood:'Good',energy:4,note:''});const b=saveCheckin(a,{day,mood:'Okay',energy:3,note:'Updated'});assert.equal(b.checkins.filter(c=>c.day===day).length,1);assert.equal(stats(b,now).checkin.note,'Updated');});
test('goal progress is bounded',()=>{const d=seed(now);assert.equal(updateGoal(d,'g1',100).goals[0].progress,5);assert.equal(updateGoal(d,'g1',-100).goals[0].progress,0);});
