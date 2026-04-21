const KEY = "ei_app_state_v1";

const defaultState = {
  pledges: [],            // {id, name, email, focus, message, createdAt}
  quizResults: {},        // { routeKey: {correct, chosen, timestamp} }
  pageCompletions: {},    // { routeKey: true }
};

export function loadState(){
  try{
    const raw = localStorage.getItem(KEY);
    if(!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(defaultState), ...parsed };
  }catch{
    return structuredClone(defaultState);
  }
}

export function saveState(next){
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function updateState(updater){
  const current = loadState();
  const next = updater(current);
  saveState(next);
  return next;
}

export function resetState(){
  localStorage.removeItem(KEY);
}

export function uid(prefix="id"){
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
