import type { ProblemConfig } from '../../types';

type Props = {
  open: boolean;
  config: ProblemConfig;
  onClose: () => void;
};

export function ProblemDescriptionModal({ open, config, onClose }: Props) {
  if (!open) {
    return null;
  }

  return (
    <div className="modal-mask" data-testid="problem-desc-mask" onClick={onClose}>
      <section
        className="problem-desc-modal"
        data-testid="problem-desc-modal"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <header className="problem-desc-header">
          <h3>
            LeetCode {config.number}. {config.title} - 题目描述
          </h3>
          <button type="button" data-testid="problem-desc-close" className="close-btn" onClick={onClose}>
            关闭
          </button>
        </header>
        <div className="problem-desc-content">
          <p className="problem-desc-text" data-testid="problem-desc-text">
            {config.problemDescription}
          </p>
          <section className="problem-desc-section" data-testid="problem-desc-constraints">
            <h4>约束条件</h4>
            <ul>
              {config.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
            {config.constraints.length === 0 && <p>暂无约束数据。</p>}
          </section>
        </div>
      </section>
    </div>
  );
}