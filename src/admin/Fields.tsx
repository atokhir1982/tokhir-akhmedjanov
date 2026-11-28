import { useRef, useState, type ChangeEvent } from 'react'
import { ArrowDown, ArrowUp, CloudUpload, FileUp, ImagePlus, Plus, Trash2 } from 'lucide-react'
import {
  approximateDataUrlSize,
  fileAsDataUrl,
  formatBytes,
  imageAsDataUrl,
  isDataUrl,
} from './localFiles'

export type FieldSpec =
  | { kind: 'text'; key: string; label: string; hint?: string; placeholder?: string; wide?: boolean }
  | { kind: 'textarea'; key: string; label: string; hint?: string; rows?: number; wide?: boolean }
  | { kind: 'number'; key: string; label: string; hint?: string; wide?: boolean }
  | { kind: 'toggle'; key: string; label: string; hint?: string }
  | { kind: 'list'; key: string; label: string; hint?: string }
  | { kind: 'image'; key: string; label: string; hint?: string }
  | { kind: 'file'; key: string; label: string; hint?: string; accept: string }
  | {
      kind: 'nested'
      key: string
      label: string
      hint?: string
      schema: FieldSpec[]
      createNew: () => Record<string, unknown>
      titleKey: string
      addLabel: string
    }

type Row = Record<string, unknown>

export interface Uploader {
  upload: (file: File) => Promise<string>
  enabled: boolean
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function asNumber(value: unknown): number {
  return typeof value === 'number' ? value : 0
}

function asBoolean(value: unknown): boolean {
  return value === true
}

function asList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(asString) : []
}

function asRows(value: unknown): Row[] {
  return Array.isArray(value) ? (value as Row[]) : []
}

export function Field({
  spec,
  value,
  onChange,
  uploader,
}: {
  spec: FieldSpec
  value: unknown
  onChange: (value: unknown) => void
  uploader?: Uploader
}) {
  const wide = 'wide' in spec && spec.wide ? ' field--wide' : ''

  switch (spec.kind) {
    case 'text':
      return (
        <label className={`field ${wide}`}>
          <span className="field-label">{spec.label}</span>
          <input
            type="text"
            value={asString(value)}
            placeholder={spec.placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
          {spec.hint && <small>{spec.hint}</small>}
        </label>
      )
    case 'textarea':
      return (
        <label className={`field ${wide}`}>
          <span className="field-label">{spec.label}</span>
          <textarea
            value={asString(value)}
            rows={spec.rows ?? 4}
            onChange={(event) => onChange(event.target.value)}
          />
          {spec.hint && <small>{spec.hint}</small>}
        </label>
      )
    case 'number':
      return (
        <label className={`field ${wide}`}>
          <span className="field-label">{spec.label}</span>
          <input
            type="number"
            min={0}
            max={100}
            value={asNumber(value)}
            onChange={(event) => onChange(Number(event.target.value))}
          />
          {spec.hint && <small>{spec.hint}</small>}
        </label>
      )
    case 'toggle':
      return (
        <label className="field field--toggle">
          <span className="field-label">{spec.label}</span>
          <button
            type="button"
            role="switch"
            aria-checked={asBoolean(value)}
            className={`switch ${asBoolean(value) ? 'switch--on' : ''}`}
            onClick={() => onChange(!asBoolean(value))}
          >
            <span />
          </button>
          {spec.hint && <small>{spec.hint}</small>}
        </label>
      )
    case 'list':
      return <ListField spec={spec} value={asList(value)} onChange={onChange} />
    case 'image':
      return (
        <FileField
          spec={spec}
          value={asString(value)}
          onChange={onChange}
          uploader={uploader}
          image
        />
      )
    case 'file':
      return (
        <FileField
          spec={spec}
          value={asString(value)}
          onChange={onChange}
          uploader={uploader}
        />
      )
    case 'nested':
      return (
        <div className={`field ${wide}`}>
          <span className="field-label">{spec.label}</span>
          <ObjectList
            items={asRows(value)}
            onChange={onChange}
            schema={spec.schema}
            createNew={spec.createNew}
            titleKey={spec.titleKey}
            addLabel={spec.addLabel}
            uploader={uploader}
          />
          {spec.hint && <small>{spec.hint}</small>}
        </div>
      )
  }
}

function ListField({
  spec,
  value,
  onChange,
}: {
  spec: Extract<FieldSpec, { kind: 'list' }>
  value: string[]
  onChange: (value: string[]) => void
}) {
  return (
    <div className="field field--wide">
      <span className="field-label">{spec.label}</span>
      <div className="list-editor">
        {value.map((item, index) => (
          <div className="list-row" key={index}>
            <span className="list-index">{String(index + 1).padStart(2, '0')}</span>
            <input
              type="text"
              value={item}
              onChange={(event) => {
                const next = [...value]
                next[index] = event.target.value
                onChange(next)
              }}
            />
            <button
              type="button"
              className="icon-button icon-button--danger"
              aria-label="Remove item"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        <button type="button" className="add-row" onClick={() => onChange([...value, ''])}>
          <Plus size={15} /> Add item
        </button>
      </div>
      {spec.hint && <small>{spec.hint}</small>}
    </div>
  )
}

function FileField({
  spec,
  value,
  onChange,
  uploader,
  image = false,
}: {
  spec: Extract<FieldSpec, { kind: 'image' | 'file' }>
  value: string
  onChange: (value: string) => void
  uploader?: Uploader
  image?: boolean
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const localInput = useRef<HTMLInputElement>(null)

  const accept = 'accept' in spec ? spec.accept : 'image/*'

  const handleLocal = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange(image ? await imageAsDataUrl(file) : await fileAsDataUrl(file))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not add the file')
    } finally {
      setBusy(false)
      event.target.value = ''
    }
  }

  const handleGithub = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !uploader) return
    setBusy(true)
    setError('')
    try {
      onChange(await uploader.upload(file))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Upload failed')
    } finally {
      setBusy(false)
      event.target.value = ''
    }
  }

  const embedded = isDataUrl(value)
  const size = embedded ? approximateDataUrlSize(value) : 0

  return (
    <div className="field field--wide">
      <span className="field-label">{spec.label}</span>
      <div className="image-field">
        <input
          type="text"
          value={embedded ? `Embedded file · ${formatBytes(size)}` : value}
          placeholder={image ? 'https://… or /images/photo.jpg' : 'https://… or /CV.pdf'}
          onChange={(event) => onChange(event.target.value)}
          readOnly={embedded}
        />
        <button
          type="button"
          className={`upload-button ${busy ? 'upload-button--busy' : ''}`}
          onClick={() => localInput.current?.click()}
          disabled={busy}
          title="Store the file inside content.json — works without GitHub"
        >
          {image ? <ImagePlus size={15} /> : <FileUp size={15} />}
          {busy ? 'Adding…' : image ? 'Local image' : 'Local file'}
        </button>
        {uploader?.enabled && (
          <label className={`upload-button ${busy ? 'upload-button--busy' : ''}`}>
            <CloudUpload size={15} />
            GitHub
            <input type="file" accept={accept} onChange={handleGithub} hidden />
          </label>
        )}
        <input
          ref={localInput}
          type="file"
          accept={accept}
          onChange={handleLocal}
          hidden
        />
      </div>

      {embedded && (
        <div className="file-badge">
          <span className="file-badge-dot" />
          Saved locally in content.json · {formatBytes(size)}
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Remove embedded file"
          >
            ×
          </button>
        </div>
      )}

      {image && value && (
        <div className="image-preview">
          <img src={value} alt="Preview" onError={(event) => { event.currentTarget.style.display = 'none' }} />
        </div>
      )}

      {!image && embedded && (
        <a className="file-preview-link" href={value} target="_blank" rel="noreferrer">
          Open embedded PDF ↗
        </a>
      )}

      {error && <small className="field-error">{error}</small>}
      {spec.hint && <small>{spec.hint}</small>}
    </div>
  )
}

export function ObjectList<T extends Row>({
  items,
  onChange,
  schema,
  createNew,
  titleKey,
  addLabel,
  uploader,
  compact = false,
}: {
  items: T[]
  onChange: (items: T[]) => void
  schema: FieldSpec[]
  createNew: () => T
  titleKey: string
  addLabel: string
  uploader?: Uploader
  compact?: boolean
}) {
  const updateItem = (index: number, key: string, value: unknown) => {
    const next = items.map((item, i) => (i === index ? { ...item, [key]: value } : item))
    onChange(next)
  }

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }

  return (
    <div className={`object-list ${compact ? 'object-list--compact' : ''}`}>
      {items.map((item, index) => {
        const title = asString(item[titleKey]) || `Item ${index + 1}`
        return (
          <details className="object-card" key={index} open={items.length === 1}>
            <summary>
              <span className="object-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="object-title">{title}</span>
              <span className="object-actions" onClick={(event) => event.preventDefault()}>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Move up"
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Move down"
                  disabled={index === items.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  className="icon-button icon-button--danger"
                  aria-label="Delete item"
                  onClick={() => onChange(items.filter((_, i) => i !== index))}
                >
                  <Trash2 size={14} />
                </button>
              </span>
            </summary>
            <div className="object-fields">
              {schema.map((spec) => (
                <Field
                  key={spec.key}
                  spec={spec}
                  value={item[spec.key]}
                  onChange={(value) => updateItem(index, spec.key, value)}
                  uploader={uploader}
                />
              ))}
            </div>
          </details>
        )
      })}
      <button
        type="button"
        className="add-object"
        onClick={() => onChange([...items, createNew()])}
      >
        <Plus size={16} /> {addLabel}
      </button>
    </div>
  )
}
