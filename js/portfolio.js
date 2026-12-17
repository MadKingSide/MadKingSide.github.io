(async () => {
  'use strict';

  const gallery = document.querySelector('#project-gallery');
  const base = gallery ? '../' : './';
  const asset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//.test(path)) return path;
    return base + path.replace(/^(\.\.\/|\.\/)+/, '');
  };
  const element = (tag, className = '', text = null) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== null) node.textContent = text;
    return node;
  };
  const image = (src, alt = '') => {
    const node = element('img');
    node.src = asset(src);
    node.alt = alt;
    node.loading = 'lazy';
    return node;
  };
  const video = (src) => {
    const node = element('video');
    node.src = asset(src);
    node.controls = true;
    node.playsInline = true;
    node.preload = 'metadata';
    return node;
  };
  const technologyIcon = (name) => {
    const key = name.toLowerCase();
    const icon = key === 'unity'
      ? 'UnityWhite.png'
      : key === 'ue5' || key === 'unreal'
        ? 'UE5White.png'
        : `${name}.png`;
    return `Assets/application_logo/${icon}`;
  };

  let projects;
  try {
    const response = await fetch(`${base}data/projects.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const list = await response.json();
    if (!Array.isArray(list)) throw new Error('Format JSON incorrect');

    projects = list
      .filter((project) => project && project.id && project.title)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  } catch (error) {
    console.error('Chargement des projets :', error);
    const target = gallery || document.querySelector('.news');
    if (target) {
      target.append(
        element(
          'p',
          'project-warning',
          'Impossible de charger les projets. Lance le site avec un serveur local ou GitHub Pages.'
        )
      );
    }
    return;
  }

  const projectUrl = (id) =>
    `${base}Projets/Projets.html?project=${encodeURIComponent(id)}`;

  if (gallery) {
    const grid = document.querySelector('.projects__all');
    const view = document.querySelector('#project-view');
    const detail = document.querySelector('#project-detail');
    const filters = [...document.querySelectorAll('.filter')];
    const activeFilters = new Set();
    const cards = [];
    const containThumbnailIds = new Set(['C0NDU8', 'wizboys', 'bloodPact']);

    grid.replaceChildren();
    projects.forEach((project) => {
      const card = element('button', 'projects__element');
      card.type = 'button';
      card.setAttribute('aria-label', `Voir ${project.title}`);

      let cover;
      if (project.thumbnail) {
        cover = image(project.thumbnail, project.shortTitle || project.title);
        cover.className = 'projects__element__preview';
        if (containThumbnailIds.has(project.id)) {
          cover.classList.add('projects__element__preview--contain');
        }
      } else {
        cover = element(
          'div',
          'projects__element__preview projects__element__placeholder',
          'Visuel à venir'
        );
        cover.setAttribute('aria-hidden', 'true');
      }

      card.append(cover, element('h3', 'projects__element__title', project.shortTitle || project.title));
      const tags = element('div', 'projects__element__tagHolder');
      (project.labels || project.tags || []).forEach((tag) => {
        tags.append(element('span', 'sorting__genre', tag));
      });
      card.append(tags);
      card.addEventListener('click', () => navigate(project.id));
      grid.append(card);
      cards.push({ card, project });
    });

    function applyFilters() {
      cards.forEach(({ card, project }) => {
        card.hidden = ![...activeFilters].every((tag) =>
          (project.tags || []).includes(tag)
        );
      });
      filters.forEach((filter) => {
        const isActive = filter.id === 'all'
          ? activeFilters.size === 0
          : activeFilters.has(filter.id);
        filter.classList.toggle('toggled', isActive);
        filter.setAttribute('aria-pressed', String(isActive));
      });
    }

    filters.forEach((filter) => {
      filter.setAttribute('role', 'button');
      filter.tabIndex = 0;

      const toggle = () => {
        if (filter.id === 'all') {
          activeFilters.clear();
        } else if (activeFilters.has(filter.id)) {
          activeFilters.delete(filter.id);
        } else {
          activeFilters.add(filter.id);
        }
        applyFilters();
      };

      filter.addEventListener('click', toggle);
      filter.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle();
        }
      });
    });
    applyFilters();

    function render(projectId) {
      const project = projects.find((item) => item.id === projectId);
      gallery.hidden = Boolean(project);
      view.hidden = !project;
      detail.replaceChildren();

      if (!project) {
        document.title = 'Projets | Jérémy Roy-Côté';
        return;
      }

      detail.append(element('h1', '', project.title));
      if (project.creationYear) {
        detail.append(
          element('p', 'project-year', `Année de création : ${project.creationYear}`)
        );
      }
      if (project.description) {
        const description = element('div', 'project-description');
        description.innerHTML = project.description;
        detail.append(description);
      }
      if (Array.isArray(project.links) && project.links.length) {
        const links = element('nav', 'project-links');
        links.setAttribute('aria-label', 'Liens du projet');
        project.links.forEach((link) => {
          if (!link || !link.url || !link.label) return;
          const anchor = element('a', 'project-link', link.label);
          anchor.href = link.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          links.append(anchor);
        });
        if (links.childElementCount) detail.append(links);
      }

      if (Array.isArray(project.contributions) && project.contributions.length) {
        const contribution = element('section', 'project-contributions');
        contribution.append(element('h2', 'project-contributions__title', 'Ma contribution'));
        const list = element('ul', 'project-contributions__list');
        project.contributions.forEach((item) => list.append(element('li', '', item)));
        contribution.append(list);
        detail.append(contribution);
      }

      if (project.credit) detail.append(element('p', 'project-warning', project.credit));
      if (project.mainImage) detail.append(image(project.mainImage, project.title));

      if (project.video) detail.append(video(project.video));

      if (project.iframe) {
        const iframe = element('iframe');
        iframe.src = project.iframe;
        iframe.title = project.title;
        iframe.loading = 'lazy';
        detail.append(iframe);
      }

      (project.sections || []).forEach((section) => {
        if (section.heading) detail.append(element('h3', '', section.heading));
        const text = section.text ? element('p') : null;
        if (text) text.innerHTML = section.text;
        if (text && !section.video) detail.append(text);
        if (section.image) {
          detail.append(image(section.image, section.heading || project.title));
        }
        if (section.video) detail.append(video(section.video));
        if (text && section.video) detail.append(text);
      });

      const technologies = [
        ...(project.apps || []),
        ...(project.languages || [])
      ];
      if (technologies.length) {
        detail.append(element('h2', '', 'Outils et langages'));
        const row = element('div', 'project-tech');
        technologies.forEach((technology) => {
          row.append(image(technologyIcon(technology), technology));
        });
        detail.append(row);
      }

      document.title = `${project.title} | Jérémy Roy-Côté`;
    }

    const sync = () => render(new URLSearchParams(location.search).get('project'));
    const navigate = (id) => {
      const url = new URL(location.href);
      if (id) url.searchParams.set('project', id);
      else url.searchParams.delete('project');
      history.pushState({}, '', url);
      sync();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    document.querySelector('#project-back').addEventListener('click', () => navigate(null));
    window.addEventListener('popstate', sync);
    sync();
  } else {
    const wrapper = document.querySelector('.news__swiper__wrapper');
    if (!wrapper) return;

    wrapper.replaceChildren();
    const featured = projects.filter((project) => project.featured);
    featured.forEach((project) => {
      const slide = element('a', 'swiper-slide news__swiper__slide');
      slide.href = projectUrl(project.id);
      const cover = image(project.thumbnail, project.shortTitle || project.title);
      cover.className = 'news__img';
      const caption = element('div', 'news__swiper__text');
      caption.append(element('p', 'news__text', project.shortTitle || project.title));
      slide.append(cover, caption);
      wrapper.append(slide);
    });

    if (featured.length < 2) {
      document.querySelectorAll('.news__swiper__arrow, .swiper-pagination')
        .forEach((control) => {
          control.hidden = true;
        });
    }
    if (typeof Swiper !== 'undefined' && featured.length > 1) {
      new Swiper('.news__swiper', {
        loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        }
      });
    }
  }
})();
