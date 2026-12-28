import { Pipe, PipeTransform } from '@angular/core';

/**
 * Escapes the text and turns URLs into links. The result is a plain string on purpose, so that
 * Angular sanitizes it when it is bound to innerHTML.
 */
@Pipe({ name: 'autolink', standalone: false })
export class AutoLinkPipe implements PipeTransform {
  transform(text: string, maxUrlLength = 25): string {
    if (!text) {
      return '';
    }

    return text
      .split(/(https?:\/\/[^\s"'<>`]+)/g)
      .map((part, index) => (index % 2 ? this.createLink(part, maxUrlLength) : this.escape(part)))
      .join('');
  }

  private createLink(url: string, maxUrlLength: number): string {
    const href = this.escape(url);
    return `<a href="${href}" title="${href}" target="_blank">${this.escape(this.shorten(url, maxUrlLength))}</a>`;
  }

  private shorten(url: string, maxUrlLength: number): string {
    if (url.length <= maxUrlLength) {
      return url;
    }

    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      return `${url.slice(0, maxUrlLength)}...`;
    }

    // Show some of the path if there is space left after protocol, domain and "..."
    const base = `${parsed.protocol}//${parsed.hostname}`;
    const remainingSpace = maxUrlLength - base.length - 3;
    const path = parsed.pathname + parsed.search + parsed.hash;
    return `${base}${remainingSpace > 5 ? path.substring(0, remainingSpace) : ''}...`;
  }

  private escape(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
}
