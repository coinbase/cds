import { StrictMode } from 'react';
import { act, render, screen } from '@testing-library/react';

import { DefaultThemeProvider } from '../../../../utils/test';
import { CartesianChartProvider } from '../../ChartProvider';
import type { CartesianChartContextValue } from '../../utils/context';
import { ChartText } from '../ChartText';

type Box = { x: number; y: number; width: number; height: number };

type MockObserver = { callback: ResizeObserverCallback; target: Element | null };

const observers: MockObserver[] = [];

class MockResizeObserver {
  private readonly instance: MockObserver;

  constructor(callback: ResizeObserverCallback) {
    this.instance = { callback, target: null };
    observers.push(this.instance);
  }

  observe(target: Element) {
    this.instance.target = target;
  }

  unobserve() {}

  disconnect() {
    this.instance.target = null;
  }
}

/** Delivers a size to every connected observer, like the browser does after layout. */
const fireResize = (width: number, height: number) => {
  act(() => {
    observers.forEach(({ callback, target }) => {
      if (!target) return;
      callback(
        [{ target, contentRect: { width, height } } as unknown as ResizeObserverEntry],
        {} as ResizeObserver,
      );
    });
  });
};

const chartContext = {
  animate: false,
  width: 600,
  height: 400,
} as unknown as CartesianChartContextValue;

const renderLabel = ({ label = 'May 4', x = 300 }: { label?: string; x?: number } = {}) => (
  <StrictMode>
    <DefaultThemeProvider>
      <CartesianChartProvider value={chartContext}>
        <svg>
          <ChartText testID="label" x={x} y={200}>
            {label}
          </ChartText>
        </svg>
      </CartesianChartProvider>
    </DefaultThemeProvider>
  </StrictMode>
);

const getBackgroundWidth = () => {
  const width = screen
    .getByTestId('label')
    .querySelector('rect')
    ?.style.getPropertyValue('--width');
  return width || null;
};

describe('ChartText', () => {
  const svgPrototype = SVGElement.prototype as SVGElement & { getBBox?: () => Box };
  const originalGetBBox = svgPrototype.getBBox;
  const originalResizeObserver = globalThis.ResizeObserver;
  let box: Box;
  let getBBox: jest.Mock<Box, []>;

  beforeEach(() => {
    observers.length = 0;
    box = { x: 280, y: 192, width: 40, height: 16 };
    getBBox = jest.fn(() => box);
    svgPrototype.getBBox = getBBox;
    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;
  });

  afterEach(() => {
    svgPrototype.getBBox = originalGetBBox;
    globalThis.ResizeObserver = originalResizeObserver;
  });

  it('renders text without a background box when getBBox is unavailable', () => {
    delete svgPrototype.getBBox;

    render(renderLabel());
    fireResize(40, 16);

    expect(screen.getByText('May 4')).toBeInTheDocument();
    expect(getBackgroundWidth()).toBeNull();
  });

  it('measures once on mount and skips repeat reads when StrictMode re-runs effects', () => {
    render(renderLabel());
    expect(getBackgroundWidth()).toBe('40px');
    expect(getBBox).toHaveBeenCalledTimes(1);

    // The re-created observer reports the already measured size.
    fireResize(40.4, 16);
    expect(getBBox).toHaveBeenCalledTimes(1);
  });

  it('keeps the last measurement while hidden and re-measures real size changes', () => {
    render(renderLabel());
    getBBox.mockClear();

    // A hidden ancestor reports 0x0 for text that still has content.
    fireResize(0, 0);
    expect(getBBox).not.toHaveBeenCalled();
    expect(getBackgroundWidth()).toBe('40px');

    box = { ...box, width: 64 };
    fireResize(64, 16);
    expect(getBBox).toHaveBeenCalledTimes(1);
    expect(getBackgroundWidth()).toBe('64px');
  });

  it('re-measures when a position prop changes', () => {
    const { rerender } = render(renderLabel());
    getBBox.mockClear();

    box = { ...box, x: 380 };
    rerender(renderLabel({ x: 400 }));

    expect(getBBox).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('label').querySelector('rect')).toHaveAttribute('x', '380');
  });

  it('re-measures after a 0x0 measurement while hidden on mount', () => {
    box = { x: 0, y: 0, width: 0, height: 0 };
    render(renderLabel());
    expect(getBackgroundWidth()).toBeNull();

    box = { x: 280, y: 192, width: 40, height: 16 };
    fireResize(40, 16);
    expect(getBackgroundWidth()).toBe('40px');
  });

  it('collapses the background box when the label becomes empty', () => {
    const { rerender } = render(renderLabel());

    box = { x: 300, y: 200, width: 0, height: 0 };
    rerender(renderLabel({ label: '' }));
    fireResize(0, 0);

    expect(getBackgroundWidth()).toBe('0');
  });
});
