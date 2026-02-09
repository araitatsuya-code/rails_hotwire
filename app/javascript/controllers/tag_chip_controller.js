// ==========================================
// Tag Chip Stimulus Controller
// ==========================================
// タグチップの追加・削除を管理する。
//
// 使い方:
//   <div data-controller="tag-chip">
//     <input data-tag-chip-target="input"
//            data-action="keydown->tag-chip#addOnEnter">
//     <button data-action="click->tag-chip#add">追加</button>
//     <div data-tag-chip-target="list">
//       <!-- タグチップがここに追加される -->
//     </div>
//     <input type="hidden" data-tag-chip-target="hidden" name="tags">
//   </div>
//
// Enter キーまたは「追加」ボタンでタグを追加。
// 各チップの × ボタンで個別に削除。
// hidden input にカンマ区切りで値を保持。
// ==========================================

import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["input", "list", "hidden"]

  // 内部でタグ一覧を配列として管理
  tags = []

  // Enter キーでタグ追加
  addOnEnter(event) {
    if (event.key === "Enter") {
      event.preventDefault()
      this.add()
    }
  }

  // タグを追加
  add() {
    const value = this.inputTarget.value.trim()
    if (value === "" || this.tags.includes(value)) {
      // 空文字 or 重複は無視
      this.inputTarget.value = ""
      return
    }

    this.tags.push(value)
    this.inputTarget.value = ""
    this.render()
  }

  // プリセットボタンからタグを追加
  addPreset(event) {
    const tag = event.currentTarget.dataset.tag
    if (tag && !this.tags.includes(tag)) {
      this.tags.push(tag)
      this.render()
    }
  }

  // タグを削除（data-tag 属性で対象を特定）
  remove(event) {
    const tag = event.currentTarget.dataset.tag
    this.tags = this.tags.filter(t => t !== tag)
    this.render()
  }

  // チップ一覧を再描画 & hidden input を更新
  render() {
    this.listTarget.innerHTML = this.tags.map(tag => `
      <span class="badge rounded-pill text-bg-primary d-inline-flex align-items-center me-1 mb-1 fs-6 py-2 px-3">
        ${this.escapeHtml(tag)}
        <button type="button"
                class="btn-close btn-close-white ms-2"
                style="font-size: 0.6em;"
                data-action="click->tag-chip#remove"
                data-tag="${this.escapeAttr(tag)}"
                aria-label="削除"></button>
      </span>
    `).join("")

    // hidden input にカンマ区切りで格納
    this.hiddenTarget.value = this.tags.join(",")
  }

  // XSS 対策: HTML エスケープ
  escapeHtml(str) {
    const div = document.createElement("div")
    div.textContent = str
    return div.innerHTML
  }

  // XSS 対策: 属性値エスケープ
  escapeAttr(str) {
    return str.replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  }
}
