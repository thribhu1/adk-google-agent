/*
 Copyright 2025 Google LLC

 Licensed under the Apache License, Version 2.0 (the "License");
 you may not use this file except in compliance with the License.
 You may obtain a copy of the License at

      https://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, software
 distributed under the License is distributed on an "AS IS" BASIS,
 WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 See the License for the specific language governing permissions and
 limitations under the License.
 */

/**
 * A2UI Renderer
 *
 * Compatibility renderer for environments where @a2ui/web-lib
 * is unavailable. It falls back to a readable JSON card view.
 */

import type { SourceInfo } from "./a2a-client";

export class A2UIRenderer {
  /**
   * Render A2UI JSON into a message element.
   */
  render(messageElement: HTMLDivElement, a2uiMessages: unknown[], source?: SourceInfo): void {
    if (!a2uiMessages || a2uiMessages.length === 0) {
      return;
    }

    // Create a container for the A2UI content
    const container = document.createElement("div");
    container.className = "a2ui-container";

    // Find the message content element
    const contentEl = messageElement.querySelector(".message-content");
    if (!contentEl) {
      console.error("[A2UIRenderer] Message content element not found");
      return;
    }

    contentEl.appendChild(container);

    // Fallback rendering when A2UI web component package is unavailable.
    this.renderFallback(container, a2uiMessages);

    // Add source attribution if available
    if (source && (source.url || source.provider)) {
      this.renderSourceAttribution(container, source);
    }
  }

  /**
   * Render source attribution below the A2UI content.
   */
  private renderSourceAttribution(container: HTMLElement, source: SourceInfo): void {
    const attribution = document.createElement("div");
    attribution.className = "source-attribution";

    // If we have a URL, make it a link; otherwise just show the text
    if (source.url) {
      attribution.innerHTML = `
        <span class="source-label">Source:</span>
        <a href="${source.url}" target="_blank" rel="noopener noreferrer" class="source-link">
          ${source.title || source.provider}
        </a>
        <span class="source-provider">— ${source.provider}</span>
      `;
    } else {
      attribution.innerHTML = `
        <span class="source-label">Source:</span>
        <span class="source-link">${source.title || source.provider}</span>
        <span class="source-provider">— ${source.provider}</span>
      `;
    }
    container.appendChild(attribution);
  }

  private renderFallback(container: HTMLElement, a2uiMessages: unknown[]): void {
    const card = document.createElement("div");
    card.className = "a2ui-fallback-card";
    card.style.marginTop = "16px";
    card.style.padding = "12px";
    card.style.border = "1px solid var(--border-color, rgba(255,255,255,0.12))";
    card.style.borderRadius = "12px";
    card.style.background = "rgba(255,255,255,0.03)";

    const title = document.createElement("div");
    title.textContent = "Interactive content (compatibility mode)";
    title.style.fontSize = "13px";
    title.style.opacity = "0.85";
    title.style.marginBottom = "8px";
    card.appendChild(title);

    const pre = document.createElement("pre");
    pre.style.margin = "0";
    pre.style.whiteSpace = "pre-wrap";
    pre.style.wordBreak = "break-word";
    pre.style.fontSize = "12px";
    pre.textContent = JSON.stringify(a2uiMessages, null, 2);
    card.appendChild(pre);

    container.appendChild(card);
  }

  /**
   * Get a processor for a surface ID.
   */
  getProcessor(_surfaceId: string): undefined {
    return undefined;
  }

  /**
   * Clear all rendered surfaces.
   */
  clear(): void {
    // No-op in compatibility mode.
  }
}
