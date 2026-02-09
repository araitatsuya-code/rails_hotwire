// ==========================================
// Modal Stimulus Controller
// ==========================================
// Bootstrap モーダルを Stimulus 経由で制御する。
//
// 使い方:
//   <div data-controller="modal">
//     <button data-action="click->modal#open">開く</button>
//     <div data-modal-target="dialog" class="modal fade" ...>
//       ...
//     </div>
//   </div>
//
// Turbo Frame と組み合わせることで、
// モーダルの中身をサーバーから動的に取得できる。
// ==========================================

import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["dialog"]

  connect() {
    // Bootstrap の Modal インスタンスを生成
    this.modal = new bootstrap.Modal(this.dialogTarget)

    // モーダルが閉じたら Turbo Frame の中身をクリアする
    this.dialogTarget.addEventListener("hidden.bs.modal", () => {
      const frame = this.dialogTarget.querySelector("turbo-frame")
      if (frame) {
        frame.innerHTML = ""
      }
    })
  }

  // モーダルを開く
  open() {
    this.modal.show()
  }

  // モーダルを閉じる
  close() {
    this.modal.hide()
  }

  disconnect() {
    this.modal.dispose()
  }
}
