# ==========================================
# UI コンポーネント テスト用コントローラ
# モーダル・テーブル・タグチップの動作確認ページを提供
# ==========================================
class ComponentsController < ApplicationController
  # GET / — 全コンポーネントを表示するテストページ
  def index
  end

  # GET /components/modal_content
  # Turbo Frame でモーダルの中身だけを返す
  def modal_content
    render partial: "components/modal_body", locals: {
      title: params[:title] || "モーダルタイトル",
      body:  params[:body]  || "これは Turbo Frame 経由で読み込まれたモーダルの内容です。"
    }
  end
end
