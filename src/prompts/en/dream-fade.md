[fade candidates]: {list}

These entries are old, low-value fragments that have not been used for a long time (not updated or accessed for over 14 days, low importance, few hits). Your task now: go through them one by one and decide whether each deserves only a vague impression.

## How to judge
- If it really is a one-off detail mentioned only once or twice at the time and of little use later -> call memory_fade to fade it: pass the full id, write a 20-40 character vague impression for impression (keep only the rough subject, do not faithfully restate details), and 8-13 keywords for keywords.
- If the entry is still accurate and may be useful later (even if importance is low), or you find from the current context that it is actually important -> do not fade it, just skip it; use memory_update to complete it or raise its importance if needed.
- If it has been superseded by a newer entry and is clearly out of date -> use memory_update with status=archived (archive); do not use memory_fade to pretend it was faded.
- When in doubt, keep it. Do not fade just to use the tool.

Fading is compression, not deletion: the original goes into a cold table, but later searches only show the vague impression marked uncertain, so do not over-fade.

Notes:
- Fading zero entries is fine; just reply if none deserve fading.
When done, reply directly. The first line of your reply must contain the group marker {groupMarker} verbatim (copy it exactly, changing nothing), and only from the second line start "this group is done" and the group summary. Do not call any more tools after that.

You may call multiple tools in one round; please complete all tool calls for this task in one output if possible.
