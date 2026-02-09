Rails.application.routes.draw do
  # ==========================================
  # UI コンポーネント テストページ
  # ==========================================
  root "components#index"

  # モーダルの中身を Turbo Frame で返すエンドポイント
  get "components/modal_content", to: "components#modal_content"

  get "up" => "rails/health#show", as: :rails_health_check
end
