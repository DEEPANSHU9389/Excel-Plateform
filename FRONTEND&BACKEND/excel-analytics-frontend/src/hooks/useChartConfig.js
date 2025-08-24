import { useMemo } from 'react';

/**
 * Generates memoized `data` and `options` for Chart.js components.
 *
 * @param {string[]} labels       – array of labels for the x-axis
 * @param {Object[]} datasets     – array of dataset objects ({ label, data, backgroundColor?, borderColor? })
 * @param {string}   [title]      – optional chart title
 */
const useChartConfig = ({ labels, datasets, title = '' }) => {
  const defaultColors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  ];

  const data = useMemo(
    () => ({
      labels,
      datasets: datasets.map((set, idx) => ({
        ...set,
        backgroundColor:
          set.backgroundColor || defaultColors[idx % defaultColors.length],
        borderColor:
          set.borderColor || defaultColors[idx % defaultColors.length],
      })),
    }),
    [labels, datasets]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        title: { display: Boolean(title), text: title },
      },
    }),
    [title]
  );

  return { data, options };
};

export default useChartConfig;
