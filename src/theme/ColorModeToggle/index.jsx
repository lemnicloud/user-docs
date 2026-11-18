// Swizzled from @docusaurus/theme-classic ColorModeToggle.
// Clicks advance from the live data-theme-choice attribute so the
// system / light / dark cycle cannot get stuck on system when the
// React value is stale. Icons match the console theme button: Lucide
// Sun, Moon, and Monitor at 16px with a 2px stroke, in a square ghost button.

import React from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {translate} from '@docusaurus/Translate';
import {Monitor, Moon, Sun} from 'lucide-react';

import styles from './styles.module.css';

function readColorModeChoice() {
  if (typeof document === 'undefined') {
    return null;
  }
  const raw = document.documentElement.getAttribute('data-theme-choice');
  if (raw === 'dark' || raw === 'light') {
    return raw;
  }
  // "system", "auto", missing, or anything else means follow the OS.
  return null;
}

function getNextColorMode(colorMode, respectPrefersColorScheme) {
  if (!respectPrefersColorScheme) {
    return colorMode === 'dark' ? 'light' : 'dark';
  }
  switch (colorMode) {
    case 'light':
      return 'dark';
    case 'dark':
      return null;
    default:
      return 'light';
  }
}

function getColorModeLabel(colorMode) {
  switch (colorMode) {
    case 'light':
      return translate({
        message: 'light mode',
        id: 'theme.colorToggle.ariaLabel.mode.light',
        description: 'The name for the light color mode',
      });
    case 'dark':
      return translate({
        message: 'dark mode',
        id: 'theme.colorToggle.ariaLabel.mode.dark',
        description: 'The name for the dark color mode',
      });
    default:
      return translate({
        message: 'system mode',
        id: 'theme.colorToggle.ariaLabel.mode.system',
        description: 'The name for the system color mode',
      });
  }
}

function getColorModeAriaLabel(colorMode) {
  return translate(
    {
      message: 'Switch between dark and light mode (currently {mode})',
      id: 'theme.colorToggle.ariaLabel',
      description: 'The ARIA label for the color mode toggle',
    },
    {
      mode: getColorModeLabel(colorMode),
    },
  );
}

function CurrentColorModeIcon() {
  // All three icons stay in the DOM so the correct one can show from
  // data-theme-choice before React hydrates.
  const iconProps = {size: 16, strokeWidth: 2, 'aria-hidden': true};
  return (
    <>
      <Sun {...iconProps} className={clsx(styles.toggleIcon, styles.lightToggleIcon)} />
      <Moon {...iconProps} className={clsx(styles.toggleIcon, styles.darkToggleIcon)} />
      <Monitor {...iconProps} className={clsx(styles.toggleIcon, styles.systemToggleIcon)} />
    </>
  );
}

function ColorModeToggle({
  className,
  buttonClassName,
  respectPrefersColorScheme,
  value,
  onChange,
}) {
  const isBrowser = useIsBrowser();
  return (
    <div className={clsx(styles.toggle, className)}>
      <button
        className={clsx(
          'clean-btn',
          styles.toggleButton,
          !isBrowser && styles.toggleButtonDisabled,
          buttonClassName,
        )}
        type="button"
        onClick={() =>
          onChange(
            getNextColorMode(
              isBrowser ? readColorModeChoice() : value,
              respectPrefersColorScheme,
            ),
          )
        }
        disabled={!isBrowser}
        title={getColorModeLabel(value)}
        aria-label={getColorModeAriaLabel(value)}
      >
        <CurrentColorModeIcon />
      </button>
    </div>
  );
}

export default React.memo(ColorModeToggle);
