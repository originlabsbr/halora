// Halora Tailwind preset. Maps theme keys to --ha-* custom properties.
// Usage: presets: [require('@originlabsbr/halora/tailwind-preset')]
'use strict';
module.exports = {
  "corePlugins": {
    "preflight": false
  },
  "darkMode": [
    "class",
    "[data-theme=\"dark\"]"
  ],
  "theme": {
    "extend": {
      "colors": {
        "canvas": "var(--ha-canvas)",
        "surface": "var(--ha-surface)",
        "surface-2": "var(--ha-surface-2)",
        "raised": "var(--ha-raised)",
        "sunken": "var(--ha-sunken)",
        "line": "var(--ha-border)",
        "line-strong": "var(--ha-border-strong)",
        "ink": "var(--ha-text)",
        "ink-strong": "var(--ha-text-strong)",
        "muted": "var(--ha-muted)",
        "faint": "var(--ha-faint)",
        "accent": {
          "DEFAULT": "var(--ha-accent)",
          "hover": "var(--ha-accent-hover)",
          "light": "var(--ha-accent-light)",
          "ink": "var(--ha-accent-ink)",
          "fill": "var(--ha-accent-fill)",
          "fill-hover": "var(--ha-accent-fill-hover)",
          "on": "var(--ha-on-accent)",
          "text": "var(--ha-accent-text)"
        },
        "ember": "var(--ha-ember)",
        "glow": "var(--ha-glow)",
        "teal": "var(--ha-teal)",
        "danger": "var(--ha-danger)",
        "success": "var(--ha-success)",
        "ring": "var(--ha-focus-ring)"
      },
      "fontFamily": {
        "sans": "var(--ha-font-sans)",
        "mono": "var(--ha-font-mono)",
        "display": "var(--ha-font-display)"
      },
      "fontSize": {
        "display": [
          "var(--ha-text-display)",
          {
            "lineHeight": "var(--ha-leading-display)",
            "letterSpacing": "var(--ha-tracking-display)"
          }
        ],
        "h1": [
          "var(--ha-text-h1)",
          {
            "lineHeight": "var(--ha-leading-h1)",
            "letterSpacing": "var(--ha-tracking-h1)"
          }
        ],
        "h2": [
          "var(--ha-text-h2)",
          {
            "lineHeight": "var(--ha-leading-h2)",
            "letterSpacing": "var(--ha-tracking-h2)"
          }
        ],
        "h3": [
          "var(--ha-text-h3)",
          {
            "lineHeight": "var(--ha-leading-h3)",
            "letterSpacing": "var(--ha-tracking-h3)"
          }
        ],
        "lede": [
          "var(--ha-text-lede)",
          {
            "lineHeight": "var(--ha-leading-lede)"
          }
        ],
        "body": [
          "var(--ha-text-body)",
          {
            "lineHeight": "var(--ha-leading-body)"
          }
        ],
        "small": [
          "var(--ha-text-small)",
          {
            "lineHeight": "var(--ha-leading-small)"
          }
        ],
        "caption": [
          "var(--ha-text-caption)",
          {
            "lineHeight": "var(--ha-leading-caption)"
          }
        ]
      },
      "borderRadius": {
        "sm": "var(--ha-radius-sm)",
        "md": "var(--ha-radius-md)",
        "lg": "var(--ha-radius-lg)",
        "card": "var(--ha-radius-card)",
        "pill": "var(--ha-radius-pill)"
      },
      "boxShadow": {
        "glass": "var(--ha-shadow-glass)",
        "raised": "var(--ha-shadow-raised)",
        "accent": "var(--ha-shadow-accent)",
        "overlay": "var(--ha-shadow-overlay)"
      },
      "spacing": {
        "ha-1": "var(--ha-space-1)",
        "ha-2": "var(--ha-space-2)",
        "ha-3": "var(--ha-space-3)",
        "ha-4": "var(--ha-space-4)",
        "ha-5": "var(--ha-space-5)",
        "ha-6": "var(--ha-space-6)",
        "ha-7": "var(--ha-space-7)",
        "ha-8": "var(--ha-space-8)",
        "ha-9": "var(--ha-space-9)",
        "ha-10": "var(--ha-space-10)"
      },
      "transitionTimingFunction": {
        "halora": "var(--ha-ease)",
        "halora-spring": "var(--ha-spring)"
      },
      "transitionDuration": {
        "fast": "var(--ha-dur-fast)",
        "base": "var(--ha-dur-base)",
        "slow": "var(--ha-dur-slow)",
        "reveal": "var(--ha-dur-reveal)"
      },
      "zIndex": {
        "ha-base": "0",
        "ha-sticky": "20",
        "ha-header": "50",
        "ha-drawer": "60",
        "ha-popover": "70",
        "ha-dialog": "100",
        "ha-toast": "200",
        "ha-skip": "300"
      },
      "screens": {
        "ha-sm": "480px",
        "ha-md": "640px",
        "ha-lg": "900px",
        "ha-xl": "1120px"
      },
      "maxWidth": {
        "ha-page": "var(--ha-container)",
        "ha-narrow": "var(--ha-container-narrow)",
        "ha-prose": "var(--ha-container-prose)"
      }
    }
  }
};
