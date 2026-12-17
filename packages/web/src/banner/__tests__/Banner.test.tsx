import { css } from '@linaria/core';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { DefaultThemeProvider } from '../../utils/test';
import type { BannerProps } from '../Banner';
import { Banner } from '../Banner';

const MockBanner = ({
  title = 'Failure Message',
  startIcon = 'info',
  variant = 'warning',
  testID,
  ...props
}: Partial<BannerProps>) => (
  <DefaultThemeProvider>
    <Banner startIcon={startIcon} testID={testID} title={title} variant={variant} {...props}>
      Banner content
    </Banner>
  </DefaultThemeProvider>
);

const TEST_ID = 'test-banner';

describe('Banner Actions', () => {
  beforeEach(() => {
    jest.spyOn(window, 'scrollTo').mockImplementation();
  });
  it('fires `onClose` when dismiss icon button is pressed', () => {
    const spy = jest.fn();
    render(<MockBanner showDismiss onClose={spy} testID={TEST_ID} />);

    const dismissBtn = screen.getByTestId(`${TEST_ID}-dismiss-btn`);

    fireEvent.click(dismissBtn);

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('Bannner collapses when dismiss icon button is pressed', async () => {
    const spy = jest.fn();
    render(<MockBanner showDismiss onClose={spy} testID={TEST_ID} />);
    const collapsibleTestID = `${TEST_ID}-collapsible`;

    const dismissBtn = screen.getByTestId(`${TEST_ID}-dismiss-btn`);

    // Before dismiss is pressed, banner should be visible
    expect(screen.getByTestId(collapsibleTestID)).toHaveStyle('visibility: visible');

    fireEvent.click(dismissBtn);
    expect(spy).toHaveBeenCalledTimes(1);

    // After dismiss is pressed, banner should be collapsed
    await waitFor(() => {
      expect(screen.getByTestId(collapsibleTestID)).toHaveStyle('display: none');
    });
  });
});

describe('Banner', () => {
  it('renders the start icon by default', () => {
    render(<MockBanner testID={TEST_ID} />);

    expect(screen.getByTestId(`${TEST_ID}-icon`)).toBeTruthy();
  });

  it('does not render the start icon when hideStartIcon is true', () => {
    render(<MockBanner hideStartIcon testID={TEST_ID} />);

    expect(screen.queryByTestId(`${TEST_ID}-icon`)).toBeNull();
  });

  it('renders custom start node and prioritizes it over startIcon', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          start={<span data-testid="custom-start">Custom</span>}
          startIcon="info"
          testID={TEST_ID}
          title="Banner title"
          variant="informational"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId('custom-start')).toBeTruthy();
    expect(screen.queryByTestId(`${TEST_ID}-icon`)).toBeNull();
  });

  it('hides custom start node when hideStartIcon is true', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          hideStartIcon
          start={<span data-testid="custom-start">Custom</span>}
          testID={TEST_ID}
          title="Banner title"
          variant="informational"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.queryByTestId('custom-start')).toBeNull();
  });

  it('does not render the start slot when neither start nor startIcon is provided', () => {
    render(
      <DefaultThemeProvider>
        <Banner testID={TEST_ID} title="Banner title" variant="informational">
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.queryByTestId(`${TEST_ID}-icon`)).toBeNull();
    expect(screen.getByTestId(TEST_ID).firstElementChild).toBe(
      screen.getByTestId(`${TEST_ID}-inner-end-box`),
    );
  });

  it('can set className', () => {
    const customCss = css`
      padding: 5px;
    `;

    render(
      <DefaultThemeProvider>
        <Banner
          className={customCss}
          startIcon="cashUSD"
          testID={TEST_ID}
          title=""
          variant="warning"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID)).toHaveStyle({
      padding: 5,
    });
  });

  it('can set style', () => {
    const customCss = {
      position: 'sticky',
    } as const;

    render(
      <DefaultThemeProvider>
        <Banner startIcon="cashUSD" style={customCss} testID={TEST_ID} title="" variant="warning">
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID)).toHaveStyle(customCss);
  });

  it('applies classNames/styles root and content slots', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          classNames={{ content: 'test-banner-content', root: 'test-banner-root' }}
          startIcon="cashUSD"
          styles={{ root: { borderTopWidth: 3 } }}
          testID={TEST_ID}
          title="Banner title"
          variant="warning"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID).className).toContain('test-banner-content');
    expect(screen.getByTestId(TEST_ID).className).toContain('cds-Banner-content');
    expect(screen.getByTestId(TEST_ID).parentElement?.className).toContain('test-banner-root');
    expect(screen.getByTestId(TEST_ID).parentElement?.className).toContain('cds-Banner');
  });

  it('keeps a stable top-level wrapper regardless of dismiss state', () => {
    const { container, rerender } = render(
      <DefaultThemeProvider>
        <Banner startIcon="cashUSD" testID={TEST_ID} title="Banner title" variant="warning">
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(container.firstElementChild?.tagName).toBe('DIV');

    rerender(
      <DefaultThemeProvider>
        <Banner
          showDismiss
          startIcon="cashUSD"
          testID={TEST_ID}
          title="Banner title"
          variant="warning"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(container.firstElementChild?.tagName).toBe('DIV');
  });

  it('renders warning banner correctly', () => {
    render(
      <DefaultThemeProvider>
        <Banner startIcon="cashUSD" testID={TEST_ID} title="warning banner" variant="warning">
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );
    const element = screen.getByTestId(TEST_ID);
    expect(element.className).toContain('bgWarningWash');
  });

  it('renders error banner correctly', () => {
    render(
      <DefaultThemeProvider>
        <Banner startIcon="cashUSD" testID={TEST_ID} title="error banner" variant="error">
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );
    const element = screen.getByTestId(TEST_ID);
    expect(element.className).toContain('bgNegativeWash');
  });

  it('renders informational banner correctly', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          startIcon="cashUSD"
          testID={TEST_ID}
          title="informational banner"
          variant="informational"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID).className).toContain('bgSecondary');
  });

  it('overrides start icon color', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          startIcon="info"
          startIconColor="fg"
          testID={TEST_ID}
          title="informational banner"
          variant="informational"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(`${TEST_ID}-icon`)).toHaveStyle({ color: 'var(--color-fg)' });
  });

  it('renders promotional banner correctly', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          startIcon="cashUSD"
          testID={TEST_ID}
          title="promotional banner"
          variant="promotional"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID).className).toContain('bgPrimaryWash');
  });

  it('renders contextual banner by default', () => {
    render(
      <DefaultThemeProvider>
        <Banner startIcon="cashUSD" testID={TEST_ID} title="contextual banner" variant="warning">
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID).className).toContain('400');
  });

  it('renders inline banner correctly', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          startIcon="cashUSD"
          styleVariant="inline"
          testID={TEST_ID}
          title="inline banner"
          variant="warning"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID).className).not.toContain('400');
  });

  it('renders global banner correctly', () => {
    render(
      <DefaultThemeProvider>
        <Banner
          startIcon="cashUSD"
          styleVariant="global"
          testID={TEST_ID}
          title="global banner"
          variant="warning"
        >
          Banner Content
        </Banner>
      </DefaultThemeProvider>,
    );

    expect(screen.getByTestId(TEST_ID).className).not.toContain('400');
    expect(screen.getByTestId(TEST_ID)).toHaveStyle({ borderLeftWidth: 4 });
  });
});
