/*
  Projects ka ek hi source:
  - Database (admin panel se manage) -> agar usme projects hain
  - warna portfolioData.js ki static list (fallback, site kabhi khali nahi dikhti)
  Collection, Resume page aur Resume PDF teeno yahin se parhte hain.
*/
import { useEffect, useState } from 'react';
import { projects as staticProjects } from '../data/portfolioData';
import { fetchProjects } from './api';
import { slugify } from './projectFeedback';
import { IMAGES } from './imagesMap';

const TOOLS = new Set(['Simple Resume Maker', 'Calculator', 'Sum Checker', 'Positive & Negative Checker', 'Tasbeeh Counter', 'Todo List App']);

// Local pics jo public/images mein hain. DB mein purane projects ki pic ImgBB
// par ho ya "null" string padi ho to site ka apna local pic use karo.
const LOCAL_PHOTO = {
  'online-universal-mart': 'project-1-online-universal-mart',
  'simple-resume-maker': 'project-2-simple-resume-maker',
  'mehfil-e-zaiqa': 'project-3-mehfil-e-zaiqa',
  'sum-checker': 'project-6-sum-checker',
  'positive-negative-checker': 'project-7-positive-negative-checker',
  'tasbeeh-counter': 'project-8-tasbeeh-counter',
  'hzoori-watches': 'project-9-hzoori-watches',
  'hdr-fawad-ahmed': 'project-10-hdr-fawad-ahmed',
  'homeo-order-system': 'project-11-homeo-order-system',
  'todo-list-app': 'project-12-todo-list-app',
  'zaidi-homoeo-clinic': 'project-13-zaidi-homoeo-clinic',
};
const EMPTY_IMG = /^(null|undefined|none)$/i;
const EXTERNAL_IMG = /^https?:\/\/(i\.)?ibb\.co\//i;

const cleanImg = (p, slug) => {
  const raw = p.img == null || EMPTY_IMG.test(String(p.img).trim()) ? '' : String(p.img).trim();
  const local = LOCAL_PHOTO[slug] ? IMAGES[LOCAL_PHOTO[slug]] : '';
  if (!raw) return local || ''; // pic nahi => local pic (agar hai), warna placeholder icon
  if (local && EXTERNAL_IMG.test(raw)) return local; // purani ImgBB link => reliable local copy
  return raw; // admin ki nayi upload ya custom link waisi hi rahegi
};

const normalize = (list) =>
  list.map((p) => {
    const slug = p.slug || slugify(p.title);
    return {
      ...p,
      slug,
      img: cleanImg(p, slug),
      category: p.category || (TOOLS.has(p.title) ? 'Tools & Apps' : 'Websites'),
      tags: p.tags || [],
    };
  });

let state = { projects: normalize(staticProjects), fromDb: false, loaded: false };
let inflight = null;
const subs = new Set();
const emit = () => subs.forEach((f) => f());

export function refreshProjects() {
  inflight = fetchProjects()
    .then((list) => {
      state = { projects: normalize(list.length ? list : staticProjects), fromDb: list.length > 0, loaded: true };
    })
    .catch(() => {
      state = { ...state, loaded: true }; // backend band / DB down — static list chalti rahe
    })
    .finally(emit);
  return inflight;
}

// PDF jaise non-React code ke liye
export const getProjects = () => state.projects;
export const getStaticProjects = () => normalize(staticProjects);

export function useProjects() {
  const [, tick] = useState(0);
  useEffect(() => {
    const f = () => tick((n) => n + 1);
    subs.add(f);
    if (!state.loaded && !inflight) refreshProjects();
    return () => subs.delete(f);
  }, []);
  return state;
}
