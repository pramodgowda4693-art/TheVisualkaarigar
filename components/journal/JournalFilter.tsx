"use client";

import { useState } from "react";
import type { ArticleSummary } from "@/content/journal";
import { journalCategories } from "@/content/journal-shared";
import { JournalCard } from "./JournalCards";

export function JournalFilter({ articles, offset, limit }: { articles: ArticleSummary[]; offset: number; limit: number }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const filtered = Boolean(terms.length || category);
  const visible = filtered ? articles.filter(article => {
    const searchable = [article.title, article.description, article.category, ...article.tags].join(" ").toLocaleLowerCase();
    return (!category || article.category === category) && terms.every(term => searchable.includes(term));
  }) : articles.slice(offset, offset + limit);

  function clearFilters() {
    setQuery("");
    setCategory("");
    document.getElementById("journal-search")?.focus();
  }

  return (
    <>
      <div className="journal-controls">
        <div className="journal-control">
          <label htmlFor="journal-search">Search the Journal</label>
          <input id="journal-search" type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        <div className="journal-control">
          <label htmlFor="journal-category">Category</label>
          <select id="journal-category" value={category} onChange={event => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {journalCategories.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
        {filtered && <button className="studio-text-link" onClick={clearFilters} type="button">Clear filters</button>}
      </div>
      <p className="journal-results-count" role="status">{visible.length ? `${visible.length} ${visible.length === 1 ? "article" : "articles"}` : "No articles match your filters."}</p>
      <div id="journal-results" className="journal-grid">{visible.map(article => <JournalCard key={article.slug} article={article} />)}</div>
    </>
  );
}
