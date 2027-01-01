'use client';

import { CalendarCheck, Check, SendHorizontal } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { type DemoPreview, type HomeDemoContent } from '@/types/pages/home';

import styles from './EnquiryDemo.module.css';

/**
 * The step picker and preview. Nothing plays on its own. Every step is in the HTML and shares
 * one grid cell, so the panel keeps the height of the longest; without scripts they all list
 * out (see the `scripting` query in the stylesheet).
 */
export function EnquiryDemoPlayer({ content }: { content: HomeDemoContent }) {
  const [active, setActive] = useState(0);
  const total = content.steps.length;
  const last = total - 1;
  const counter = `Step ${active + 1} of ${total}`;

  return (
    <div className={styles.demo}>
      <ol className={styles.steps} aria-label={content.stepsLabel}>
        {content.steps.map((step, index) => (
          <li
            key={step.title}
            className={styles.item}
            data-done={index < active || undefined}
            data-reached={index <= active || undefined}
          >
            <button
              type="button"
              className={styles.control}
              aria-pressed={index === active}
              aria-label={`Step ${index + 1}: ${step.title}`}
              aria-describedby={index === active ? 'enquiry-demo-active' : undefined}
              onClick={() => setActive(index)}
            >
              <span className={styles.dot} aria-hidden="true">
                {index + 1}
              </span>
              <span className={styles.controlText}>
                <span className={styles.controlTime}>{step.time}</span>
                <span className={styles.controlTitle}>{step.title}</span>
                {index === active && (
                  <span id="enquiry-demo-active" className={styles.controlDescription}>
                    {step.description}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.stage}>
        <div className={styles.panels}>
          {content.steps.map((step, index) => (
            <div key={step.title} className={styles.panel} data-active={index === active}>
              <div className={styles.stepText}>
                <p className={styles.time}>{step.time}</p>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.description}>{step.description}</p>
              </div>
              <div className={styles.window}>
                <div className={styles.windowBar}>
                  <p className={styles.windowTitle}>{content.previewTitle}</p>
                  <p className={styles.tool}>
                    <Image src={step.tool.icon} alt="" width={20} height={20} />
                    {step.tool.label}
                  </p>
                </div>
                <div className={styles.body} data-kind={step.preview.kind}>
                  <Preview preview={step.preview} time={step.time} />
                </div>
                {(step.preview.kind === 'chat' || step.preview.kind === 'reminder') && (
                  <div className={styles.composer} aria-hidden="true">
                    <span className={styles.field}>Message {content.previewTitle}</span>
                    <SendHorizontal width={20} height={20} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <div className={styles.status} aria-live="polite">
            <p className={styles.counter} data-active={active !== last}>
              {counter}
            </p>
            <p className={styles.outcome} data-active={active === last}>
              {content.outcome}
            </p>
          </div>

          {/* aria-disabled, not disabled, so focus isn't dropped at either end. */}
          <div className={styles.pager}>
            <button
              type="button"
              className={styles.page}
              aria-disabled={active === 0}
              onClick={() => setActive(Math.max(0, active - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className={styles.page}
              aria-disabled={active === last}
              onClick={() => setActive(Math.min(last, active + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Preview({ preview, time }: { preview: DemoPreview; time: string }) {
  switch (preview.kind) {
    case 'chat':
      return (
        <>
          {/* The time is already in the step list, so the divider is visual only. */}
          <p className={styles.divider} aria-hidden="true">
            {time}
          </p>
          <ul className={styles.chat} data-lone={preview.messages.length === 1 || undefined}>
            {preview.messages.map((message) => (
              <li
                key={message.text}
                className={styles.bubble}
                data-automated={message.automated || undefined}
              >
                <span className="visually-hidden">{message.from}: </span>
                {message.automated && <span className={styles.automated}>Automated</span>}
                {message.text}
              </li>
            ))}
            {/* A lone message is still waiting for its reply. */}
            {preview.messages.length === 1 && (
              <li className={styles.typing} aria-hidden="true">
                <span />
                <span />
                <span />
              </li>
            )}
          </ul>
        </>
      );
    case 'slots':
      return (
        <>
          <p className={styles.day}>{preview.day}</p>
          <ul className={styles.slots}>
            {preview.slots.map((slot) => {
              const taken = preview.taken.includes(slot);
              const selected = slot === preview.selected;
              return (
                <li
                  key={slot}
                  className={styles.slot}
                  data-taken={taken || undefined}
                  data-selected={selected || undefined}
                >
                  {selected && <Check aria-hidden="true" width={18} height={18} />}
                  {taken ? <s>{slot}</s> : slot}
                  {taken && <span className="visually-hidden"> (taken)</span>}
                  {selected && <span className="visually-hidden"> (selected)</span>}
                </li>
              );
            })}
          </ul>
        </>
      );
    case 'handoff':
      return (
        <>
          <p className={styles.confirmation}>
            <CalendarCheck aria-hidden="true" width={24} height={24} />
            {preview.confirmation}
          </p>
          <p className={styles.note}>{preview.note}</p>
        </>
      );
    case 'reminder':
      return (
        <>
          <p className={styles.divider}>{preview.when}</p>
          <p className={styles.sms}>{preview.text}</p>
        </>
      );
  }
}
