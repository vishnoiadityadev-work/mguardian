import React from 'react';
import { Check, Minus } from 'lucide-react';
import { TRADITIONAL_VS_META } from '../../data/metamorphosys';

const GROUP_MAP = {
  Information: 'understanding',
  Visibility: 'understanding',
  Initiative: 'execution',
  Workflows: 'execution',
  'Owner Load': 'execution',
};

const GROUPS = [
  { id: 'understanding', label: 'Understanding & Clarity' },
  { id: 'execution', label: 'Execution & Autonomy' },
];

/**
 * Spotlight Comparison Table comparing Traditional Business Software
 * against Meta-Morphosys, with Meta-Morphosys Vision permanently spotlighted.
 */
export default function SpotlightComparisonTable() {
  const enrichedRows = TRADITIONAL_VS_META.map((row) => ({
    ...row,
    groupId: GROUP_MAP[row.aspect] || 'execution',
  }));

  let runningRowIndex = 0;

  return (
    <div className="meta-spotlight-shell">
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="meta-compare-caption"
        className="meta-compare-table-wrap meta-spotlight-wrap"
      >
        <table className="meta-spotlight-table">
          <caption id="meta-compare-caption" className="sr-only">
            Comparison between traditional business software and the Meta-Morphosys vision
          </caption>
          <thead>
            <tr>
              <th scope="col" className="meta-spotlight-corner">
                <span className="sr-only">Focus</span>
              </th>
              <th scope="col" className="meta-spotlight-colhead">
                <div className="meta-spotlight-colbtn">
                  <span className="meta-spotlight-colbadge">Legacy approach</span>
                  <span className="meta-spotlight-colname">Traditional Business Software</span>
                  <span className="meta-spotlight-colsub">Static tools &amp; manual coordination</span>
                </div>
              </th>
              <th scope="col" className="meta-spotlight-colhead is-spotlight">
                <div className="meta-spotlight-colbtn">
                  <span className="meta-spotlight-colbadge">Run on Autopilot</span>
                  <span className="meta-spotlight-colname">Meta-Morphosys Vision</span>
                  <span className="meta-spotlight-colsub">Living Understanding of your business</span>
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {GROUPS.map((group) => {
              const rowsInGroup = enrichedRows.filter((r) => r.groupId === group.id);
              return (
                <React.Fragment key={group.id}>
                  <tr className="meta-spotlight-group-row">
                    <th scope="colgroup" colSpan={3} className="meta-spotlight-group-cell">
                      <span>{group.label}</span>
                    </th>
                  </tr>

                  {rowsInGroup.map((row) => {
                    const rowIndex = runningRowIndex++;
                    return (
                      <tr
                        key={row.aspect}
                        className="meta-spotlight-row"
                        style={{ '--row-i': rowIndex }}
                      >
                        <th scope="row" className="meta-spotlight-aspect">
                          {row.aspect}
                        </th>

                        <td className="meta-spotlight-cell">
                          <div className="meta-spotlight-cell-inner">
                            <span className="meta-spotlight-marker is-dash" aria-hidden="true">
                              <Minus size={12} />
                            </span>
                            <span className="meta-spotlight-text">{row.traditional}</span>
                          </div>
                        </td>

                        <td className="meta-spotlight-cell is-spotlight">
                          <div className="meta-spotlight-cell-inner">
                            <span className="meta-spotlight-marker is-lit-check" aria-hidden="true">
                              <Check size={12} strokeWidth={2.6} />
                            </span>
                            <span className="meta-spotlight-text">{row.metamorphosys}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
